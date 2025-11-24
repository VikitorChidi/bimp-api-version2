import {Injectable, NotFoundException} from '@nestjs/common';
import {LoggerService} from '@common/logger/logger.service';
import {InjectEntityManager, InjectRepository} from '@nestjs/typeorm';
import {EntityManager, Repository} from 'typeorm';
import {I18nService} from 'nestjs-i18n';
import {EntityServiceStrategy} from '@common/entity.service.strategy';
import {EntityStatus} from '@common/base.entity';
import {DatabaseAction} from '@common/enumerations/db_action.enum';
import {Agency} from '@multi-tenancy/agency/entities/agency.entity';
import {AgencyValidationService} from '@multi-tenancy/agency/validation/validation.service';
import {RedisService} from '@database/redis/redis.service';
import {CloudinaryService} from '@storage/cloudinary/cloudinary.service';
import {File} from '@storage/file/entities/file.entity';
import {FileType} from '@common/enumerations/file_type.enum';
import {IPaginationOptions, paginate, Pagination} from 'nestjs-typeorm-paginate';
import {CoreConstants} from '@common/utils/core.constants';

@Injectable()
export class AgencyService implements EntityServiceStrategy<Agency> {
    private readonly CACHE_TTL = 3600; // 1 hour

    constructor(
        private readonly logger: LoggerService,
        private readonly i18n: I18nService,
        @InjectRepository(Agency)
        private readonly agencyRepository: Repository<Agency>,
        @InjectEntityManager()
        private readonly entityManager: EntityManager,
        private readonly agencyValidator: AgencyValidationService,
        private readonly redisService: RedisService,
        private readonly cloudinaryService: CloudinaryService,
    ) {
        this.logger.setContext(AgencyService.name);
    }

    async activate(ids: number[]): Promise<void> {
        await Promise.all(
            ids.map(async (id) => {
                const agency = await this.agencyRepository.findOne({where: {id}});
                if (agency) {
                    agency.status = EntityStatus.ACTIVE;
                    await this.agencyRepository.save(agency);
                    await this.invalidateCache(agency);
                }
            }),
        );
    }

    async create(data: Agency, logo?: Express.Multer.File): Promise<Agency> {
        await this.agencyValidator.validate(data, DatabaseAction.CREATE);

        return await this.entityManager.transaction(async (transactionalEntityManager) => {
            // Handle logo upload if provided
            if (logo) {
                data.logo = await this.uploadLogo(logo, transactionalEntityManager);
            }

            return await transactionalEntityManager.save(Agency, data);
        });
    }

    async deactivate(ids: number[]): Promise<void> {
        await Promise.all(
            ids.map(async (id) => {
                const agency = await this.agencyRepository.findOne({where: {id}});
                if (agency) {
                    agency.status = EntityStatus.INACTIVE;
                    await this.agencyRepository.save(agency);
                    await this.invalidateCache(agency);
                }
            }),
        );
    }

    async findByPk(id: number): Promise<Agency | null> {
        return await this.agencyRepository.findOne({
            where: {id},
            relations: ['logo'],
        });
    }

    async modify(id: number, data: Agency, logo?: Express.Multer.File): Promise<Agency> {
        data.id = id;
        await this.agencyValidator.validate(data, DatabaseAction.UPDATE);

        const existingAgency = await this.findByPk(id);
        if (!existingAgency) {
            throw new NotFoundException(
                this.i18n.t('message.errors.not_found', {args: {entity: 'Agency'}}),
            );
        }

        return await this.entityManager.transaction(async (transactionalEntityManager) => {
            // Handle logo upload if provided
            if (logo) {
                // Delete old logo from Cloudinary if exists
                if (existingAgency.logo?.publicId) {
                    await this.cloudinaryService.deleteFile(existingAgency.logo.publicId);
                    await transactionalEntityManager.remove(File, existingAgency.logo);
                }

                data.logo = await this.uploadLogo(logo, transactionalEntityManager);
            }

            const updatedAgency = transactionalEntityManager.merge(Agency, existingAgency, data);
            const savedAgency = await transactionalEntityManager.save(Agency, updatedAgency);

            // Invalidate cache after update
            await this.invalidateCache(existingAgency);

            return savedAgency;
        });
    }

    async findBySubDomain(subDomain: string): Promise<Agency | null> {
        const cacheKey = `agency:subdomain:${subDomain}`;
        // Try cache first
        const cachedAgency = await this.redisService.getCacheKey(cacheKey);
        if (cachedAgency) {
            return cachedAgency as Agency;
        }
        // Fallback to DB
        const agency = await this.agencyRepository.findOne({
            where: {subDomain},
            relations: ['logo'],
        });

        if (agency) {
            await this.redisService.setCacheKey(cacheKey, agency as object, this.CACHE_TTL);
        }

        return agency;
    }

    async findByEmail(email: string): Promise<Agency | null> {
        return await this.agencyRepository.findOne({
            where: {email},
            relations: ['logo'],
        });
    }

    async verify(id: number): Promise<Agency> {
        const agency = await this.findByPk(id);
        if (!agency) {
            throw new NotFoundException(
                this.i18n.t('message.errors.not_found', {args: {entity: 'Agency'}}),
            );
        }

        agency.verified = true;
        const savedAgency = await this.agencyRepository.save(agency);
        await this.invalidateCache(agency);
        return savedAgency;
    }

    async unverify(id: number): Promise<Agency> {
        const agency = await this.findByPk(id);
        if (!agency) {
            throw new NotFoundException(
                this.i18n.t('message.errors.not_found', {args: {entity: 'Agency'}}),
            );
        }

        agency.verified = false;
        const savedAgency = await this.agencyRepository.save(agency);
        await this.invalidateCache(agency);
        return savedAgency;
    }

    async paginate(options: IPaginationOptions, where?: any): Promise<Pagination<Agency>> {
        if (where && Object.keys(where).length > 0) {
            return paginate<Agency>(this.agencyRepository, options, {
                where,
                relations: ['logo'],
                order: {
                    createdAt: 'DESC',
                },
            });
        }
        return paginate<Agency>(this.agencyRepository, options, {
            relations: ['logo'],
            order: {
                createdAt: 'DESC',
            },
        });
    }

    private async uploadLogo(logo: Express.Multer.File, entityManager: EntityManager): Promise<File> {
        const extension = logo.originalname.split('.').pop();
        const uploadResult = await this.cloudinaryService.uploadFile(
            logo.buffer,
            'image',
            undefined,
            CoreConstants.AGENCY_LOGO_FOLDER,
            extension,
        );

        const fileEntity = entityManager.create(File, {
            url: uploadResult.secure_url,
            publicId: uploadResult.public_id,
            fileType: FileType.IMAGE,
        });

        return await entityManager.save(File, fileEntity);
    }

    private async invalidateCache(agency: Agency): Promise<void> {
        await this.redisService.delCacheKey(`agency:subdomain:${agency.subDomain}`);
    }
}

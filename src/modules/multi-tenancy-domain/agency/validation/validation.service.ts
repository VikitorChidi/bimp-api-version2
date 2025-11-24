import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from '@common/logger/logger.service';
import { I18nService } from 'nestjs-i18n';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { DatabaseAction } from '@common/enumerations/db_action.enum';
import { ValidationStrategy } from '@common/validation.strategy';
import { Agency } from '@multi-tenancy/agency/entities/agency.entity';

@Injectable()
export class AgencyValidationService implements ValidationStrategy<Agency> {
    constructor(
        private readonly logger: LoggerService,
        private readonly i18n: I18nService,
        @InjectRepository(Agency)
        private readonly agencyRepo: Repository<Agency>,
    ) {
        this.logger.setContext(AgencyValidationService.name);
    }

    async validate(data: Agency, action: DatabaseAction): Promise<void> {
        if (DatabaseAction.CREATE === action) {
            await this.validateCreate(data);
        }

        if (DatabaseAction.UPDATE === action) {
            await this.validateUpdate(data);
        }
    }

    private async validateCreate(data: Agency): Promise<void> {
        // Check if agency with same email already exists
        const existingByEmail = await this.agencyRepo.findOne({
            where: { email: data.email },
        });

        if (existingByEmail) {
            throw new ConflictException(
                this.i18n.t('message.errors.already_exists', {
                    args: { entity: 'Agency with this email' },
                }),
            );
        }

        // Check if agency with same subdomain already exists
        const existingBySubDomain = await this.agencyRepo.findOne({
            where: { subDomain: data.subDomain },
        });

        if (existingBySubDomain) {
            throw new ConflictException(
                this.i18n.t('message.errors.already_exists', {
                    args: { entity: 'Agency with this subdomain' },
                }),
            );
        }
    }

    private async validateUpdate(data: Agency): Promise<void> {
        // Check if agency exists
        const existingAgency = await this.agencyRepo.findOne({
            where: { id: data.id },
        });

        if (!existingAgency) {
            throw new NotFoundException(
                this.i18n.t('message.errors.not_found', {
                    args: { entity: 'Agency' },
                }),
            );
        }

        // Check if email is being changed and if new email already exists
        if (data.email && data.email !== existingAgency.email) {
            const existingByEmail = await this.agencyRepo.findOne({
                where: { email: data.email, id: Not(data.id) },
            });

            if (existingByEmail) {
                throw new ConflictException(
                    this.i18n.t('message.errors.already_exists', {
                        args: { entity: 'Agency with this email' },
                    }),
                );
            }
        }

        // Check if subdomain is being changed and if new subdomain already exists
        if (data.subDomain && data.subDomain !== existingAgency.subDomain) {
            const existingBySubDomain = await this.agencyRepo.findOne({
                where: { subDomain: data.subDomain, id: Not(data.id) },
            });

            if (existingBySubDomain) {
                throw new ConflictException(
                    this.i18n.t('message.errors.already_exists', {
                        args: { entity: 'Agency with this subdomain' },
                    }),
                );
            }
        }
    }
}

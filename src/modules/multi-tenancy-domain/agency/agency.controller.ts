import {Mapper} from '@automapper/core';
import {InjectMapper} from '@automapper/nestjs';
import {LoggerService} from '@common/logger/logger.service';
import {CoreUtils} from '@common/utils/core.utils';
import {PaginationDto} from '@common/pagination.dto';
import {RequireAuthorities} from '@common/decorators/require-authorities.decorator';
import {
    Body,
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    Param,
    ParseIntPipe,
    Patch,
    Post,
    Put,
    Query,
    UploadedFile,
    UseGuards,
    UseInterceptors,
} from '@nestjs/common';
import {FileInterceptor} from '@nestjs/platform-express';
import {ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags} from '@nestjs/swagger';
import {I18nService} from 'nestjs-i18n';
import {Like} from 'typeorm';
import {Pagination} from 'nestjs-typeorm-paginate';
import {JwtAuthGuard} from '@security/authentication/guard/jwt-auth.guard';
import {AuthorityGuard} from '@security/authorization/guards/authority.guard';
import {AgencyService} from './agency.service';
import {Agency} from './entities/agency.entity';
import {AgencyDto} from './dto/agency.dto';
import {CreateAgencyDto} from './dto/create-agency.dto';
import {UpdateAgencyDto} from './dto/update-agency.dto';
import {ActivateAgencyDto} from './dto/activate-agency.dto';
import {DeactivateAgencyDto} from './dto/deactivate-agency.dto';

@ApiTags('Agency Management Endpoints')
@Controller({
    path: 'agency',
    version: '1',
})
export class AgencyController {
    constructor(
        private readonly agencyService: AgencyService,
        private readonly logger: LoggerService,
        private readonly i18n: I18nService,
        @InjectMapper() private readonly classMapper: Mapper,
    ) {
        this.logger.setContext(AgencyController.name);
    }

    @ApiOperation({summary: 'Create a new agency (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                name: {type: 'string', description: 'Agency name'},
                phoneNumber: {type: 'string', description: 'Contact phone number'},
                email: {type: 'string', description: 'Agency email'},
                address: {type: 'string', description: 'Physical address'},
                website: {type: 'string', description: 'Website URL'},
                subDomain: {type: 'string', description: 'Unique subdomain identifier'},
                backgroundColor: {type: 'string', description: 'Branding background color'},
                textColor: {type: 'string', description: 'Branding text color'},
                buttonColor: {type: 'string', description: 'Branding button color'},
                logo: {type: 'string', format: 'binary', description: 'Agency logo image'},
            },
            required: ['name', 'phoneNumber', 'email', 'subDomain'],
        },
    })
    @Post('/create')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    @UseInterceptors(FileInterceptor('logo'))
    async createAgency(
        @Body() dto: CreateAgencyDto,
        @UploadedFile() logo?: Express.Multer.File,
    ) {
        return CoreUtils.handleRequest(async () => {
            const data = await this.classMapper.mapAsync(dto, CreateAgencyDto, Agency);
            const createdAgency = await this.agencyService.create(data, logo);
            const result = await this.classMapper.mapAsync(createdAgency, Agency, AgencyDto);

            return {
                message: this.i18n.t('message.success.created', {args: {entity: 'Agency'}}),
                data: result,
            };
        });
    }

    @ApiOperation({summary: 'Update an existing agency (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                name: {type: 'string', description: 'Agency name'},
                phoneNumber: {type: 'string', description: 'Contact phone number'},
                email: {type: 'string', description: 'Agency email'},
                address: {type: 'string', description: 'Physical address'},
                website: {type: 'string', description: 'Website URL'},
                subDomain: {type: 'string', description: 'Unique subdomain identifier'},
                backgroundColor: {type: 'string', description: 'Branding background color'},
                textColor: {type: 'string', description: 'Branding text color'},
                buttonColor: {type: 'string', description: 'Branding button color'},
                logo: {type: 'string', format: 'binary', description: 'Agency logo image'},
            },
        },
    })
    @Put('update/:agencyId')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    @UseInterceptors(FileInterceptor('logo'))
    async updateAgency(
        @Param('agencyId', ParseIntPipe) agencyId: number,
        @Body() dto: UpdateAgencyDto,
        @UploadedFile() logo?: Express.Multer.File,
    ) {
        return CoreUtils.handleRequest(async () => {
            const existingAgency = await this.agencyService.findByPk(agencyId);
            await this.classMapper.mutateAsync(dto, existingAgency, UpdateAgencyDto, Agency);
            const updatedAgency = await this.agencyService.modify(agencyId, existingAgency, logo);
            const result = await this.classMapper.mapAsync(updatedAgency, Agency, AgencyDto);

            return {
                message: this.i18n.t('message.success.updated', {args: {entity: 'Agency'}}),
                data: result,
            };
        });
    }

    @ApiOperation({summary: 'Get agency details by ID'})
    @Get('/:agencyId')
    async getAgencyDetails(@Param('agencyId', ParseIntPipe) agencyId: number) {
        return CoreUtils.handleRequest(async () => {
            const existingAgency = await this.agencyService.findByPk(agencyId);
            const data = await this.classMapper.mapAsync(existingAgency, Agency, AgencyDto);

            return {
                message: this.i18n.t('message.success.retrieved', {args: {entity: 'Agency'}}),
                data,
            };
        });
    }

    @ApiOperation({summary: 'Get agency by subdomain'})
    @Get('/subdomain/:subDomain')
    async getAgencyBySubDomain(@Param('subDomain') subDomain: string) {
        return CoreUtils.handleRequest(async () => {
            const agency = await this.agencyService.findBySubDomain(subDomain);
            const data = await this.classMapper.mapAsync(agency, Agency, AgencyDto);

            return {
                message: this.i18n.t('message.success.retrieved', {args: {entity: 'Agency'}}),
                data,
            };
        });
    }

    @ApiOperation({summary: 'Activate agency(s) (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiBody({type: ActivateAgencyDto})
    @Patch('activate')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async activateAgencies(@Body() body: ActivateAgencyDto) {
        return CoreUtils.handleRequest(async () => {
            await this.agencyService.activate(body.ids);

            return {
                message: this.i18n.t('message.success.activated', {args: {entity: 'Agency'}}),
                data: null,
            };
        });
    }

    @ApiOperation({summary: 'Deactivate agency(s) (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiBody({type: DeactivateAgencyDto})
    @Patch('deactivate')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async deactivateAgencies(@Body() body: DeactivateAgencyDto) {
        return CoreUtils.handleRequest(async () => {
            await this.agencyService.deactivate(body.ids);

            return {
                message: this.i18n.t('message.success.deactivated', {args: {entity: 'Agency'}}),
                data: null,
            };
        });
    }

    @ApiOperation({summary: 'Verify an agency (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @Patch('verify/:agencyId')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async verifyAgency(@Param('agencyId', ParseIntPipe) agencyId: number) {
        return CoreUtils.handleRequest(async () => {
            const agency = await this.agencyService.verify(agencyId);
            const data = await this.classMapper.mapAsync(agency, Agency, AgencyDto);

            return {
                message: this.i18n.t('message.success.updated', {args: {entity: 'Agency verification'}}),
                data,
            };
        });
    }

    @ApiOperation({summary: 'Un-verify an agency (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @Patch('un-verify/:agencyId')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async unVerifyAgency(@Param('agencyId', ParseIntPipe) agencyId: number) {
        return CoreUtils.handleRequest(async () => {
            const agency = await this.agencyService.unverify(agencyId);
            const data = await this.classMapper.mapAsync(agency, Agency, AgencyDto);

            return {
                message: this.i18n.t('message.success.updated', {args: {entity: 'Agency verification'}}),
                data,
            };
        });
    }

    @ApiOperation({summary: 'Get agencies in paginated table format (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @HttpCode(HttpStatus.OK)
    @Get()
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async table(@Query() paginationDto: PaginationDto) {
        return CoreUtils.handleRequest(async () => {
            let {page = 1, limit = 10, search, filter} = paginationDto;

            limit = limit > 100 ? 100 : limit;
            const where = {};

            if (search) {
                where['name'] = Like(`%${search}%`);
            }
            if (filter) {
                where['status'] = filter;
            }

            const pagination = await this.agencyService.paginate(
                {
                    page,
                    limit,
                    route: `/api/v1/agency`,
                },
                where,
            );

            const result = await this.classMapper.mapArrayAsync(
                pagination.items,
                Agency,
                AgencyDto,
            );

            return {
                message: this.i18n.t('message.success.retrieved', {args: {entity: 'Agency paginated list'}}),
                data: new Pagination(result, pagination.meta, pagination.links),
            };
        });
    }
}

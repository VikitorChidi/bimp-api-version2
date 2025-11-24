import {Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Query, UseGuards} from '@nestjs/common';
import {PermissionService} from './permission.service';
import {ApiBearerAuth, ApiBody, ApiOperation, ApiTags} from '@nestjs/swagger';
import {Mapper} from '@automapper/core';
import {InjectMapper} from '@automapper/nestjs';
import {LoggerService} from '@common/logger/logger.service';
import {CreatePermissionDto} from './dto/create-permission.dto';
import {CoreUtils} from '@common/utils/core.utils';
import {Permission} from './entities/permission.entity';
import {I18nService} from 'nestjs-i18n';
import {PermissionDto} from './dto/permission.dto';
import {PaginationDto} from '@common/pagination.dto';
import {Like} from 'typeorm';
import {Pagination} from 'nestjs-typeorm-paginate';
import {JwtAuthGuard} from '@security/authentication/guard/jwt-auth.guard';
import {AuthorityGuard} from '@security/authorization/guards/authority.guard';
import {RequireAuthorities} from '@common/decorators/require-authorities.decorator';

@ApiTags('Permission Endpoints')
@Controller({
    path: 'permission',
    version: '1',
})
export class PermissionController {
    constructor(
        private readonly permissionService: PermissionService,
        @InjectMapper() private readonly classMapper: Mapper,
        private readonly i18n: I18nService,
        private readonly logger: LoggerService,
    ) {
        this.logger.setContext(PermissionController.name);
    }

    @ApiOperation({summary: 'Create Permission (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiBody({type: CreatePermissionDto})
    @HttpCode(HttpStatus.CREATED)
    @Post('/create')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async createPermission(@Body() dto: CreatePermissionDto) {
        return CoreUtils.handleRequest(async () => {
            const permission = this.classMapper.map(dto, CreatePermissionDto, Permission);

            await this.permissionService.create(permission);

            return {
                message: this.i18n.t('message.success.created', {args: {entity: 'Permission'}}),
                data: null,
            };
        });
    }

    @ApiOperation({summary: 'Modify Permission (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiBody({type: PermissionDto})
    @HttpCode(HttpStatus.OK)
    @Patch('/modify/:permissionId')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async modifyPermission(@Param('permissionId', ParseIntPipe) permissionId: number, @Body() dto: PermissionDto) {
        return CoreUtils.handleRequest(async () => {
            const existingPermission = await this.permissionService.findByPk(permissionId);
            await this.classMapper.mutateAsync(dto, existingPermission, PermissionDto, Permission);
            await this.permissionService.modify(permissionId, existingPermission);
            return {
                message: this.i18n.t('message.success.modified', {args: {entity: 'Permission'}}),
                data: null,
            };
        });
    }

    @ApiOperation({summary: 'Activate Permission(s) (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiBody({type: Number, isArray: true, description: 'Array of Permission IDs'})
    @HttpCode(HttpStatus.OK)
    @Patch('/activate')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async activatePermission(@Body() ids: number[]) {
        return CoreUtils.handleRequest(async () => {
            await this.permissionService.activate(ids);

            return {
                message: this.i18n.t('message.success.activated', {args: {entity: 'Permission'}}),
                data: null,
            };
        });
    }

    @ApiOperation({summary: 'Deactivate Permission(s) (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiBody({type: Number, isArray: true, description: 'Array of Permission IDs'})
    @HttpCode(HttpStatus.OK)
    @Patch('/deactivate')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async deactivatePermission(@Body() ids: number[]) {
        return CoreUtils.handleRequest(async () => {
            await this.permissionService.deactivate(ids);

            return {
                message: this.i18n.t('message.success.deactivated', {args: {entity: 'Permission'}}),
                data: null,
            };
        });
    }

    @ApiOperation({summary: 'Get permission details (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @HttpCode(HttpStatus.OK)
    @Get('/details/:permissionId')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async getPermissionDetails(@Param('permissionId', ParseIntPipe) permissionId: number) {
        return CoreUtils.handleRequest(async () => {
            const existingPermission = await this.permissionService.findByPk(permissionId);

            return {
                message: this.i18n.t('message.success.retrieved', {args: {entity: 'Permission'}}),
                data: await this.classMapper.mapAsync(existingPermission, Permission, PermissionDto),
            };
        });
    }

    @ApiOperation({summary: 'Get permissions in table format (SUPER_ADMIN only)'})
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

            const pagination = await this.permissionService.paginate(
                {
                    page,
                    limit,
                    route: `/api/v1/permission`,
                },
                where,
            );

            const result = await this.classMapper.mapArrayAsync(
                pagination.items,
                Permission,
                PermissionDto,
            );

            return {
                message: this.i18n.t('message.success.retrieved', {args: {entity: 'Permission paginated list'}}),
                data: new Pagination(result, pagination.meta, pagination.links),
            };
        });
    }
}

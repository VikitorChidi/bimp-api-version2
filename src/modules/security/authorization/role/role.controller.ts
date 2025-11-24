import {Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Query, UseGuards} from '@nestjs/common';
import {RoleService} from './role.service';
import {ApiBearerAuth, ApiBody, ApiOperation, ApiTags} from '@nestjs/swagger';
import {Mapper} from '@automapper/core';
import {InjectMapper} from '@automapper/nestjs';
import {LoggerService} from '@common/logger/logger.service';
import {CreateRoleDto} from './dto/create-role.dto';
import {CoreUtils} from '@common/utils/core.utils';
import {Role} from './entities/role.entity';
import {I18nService} from 'nestjs-i18n';
import {RoleDto} from './dto/role.dto';
import {PaginationDto} from '@common/pagination.dto';
import {Like} from 'typeorm';
import {Pagination} from 'nestjs-typeorm-paginate';
import {JwtAuthGuard} from '@security/authentication/guard/jwt-auth.guard';
import {AuthorityGuard} from '@security/authorization/guards/authority.guard';
import {RequireAuthorities} from '@common/decorators/require-authorities.decorator';

@ApiTags('Role Endpoints')
@Controller({
    path: 'role',
    version: '1',
})
export class RoleController {
    constructor(
        private readonly roleService: RoleService,
        @InjectMapper() private readonly classMapper: Mapper,
        private readonly i18n: I18nService,
        private readonly logger: LoggerService,
    ) {
        this.logger.setContext(RoleController.name);
    }

    @ApiOperation({summary: 'Create Role (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiBody({type: CreateRoleDto})
    @HttpCode(HttpStatus.CREATED)
    @Post('/create')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async createRole(@Body() dto: CreateRoleDto) {
        return CoreUtils.handleRequest(async () => {
            const role = this.classMapper.map(dto, CreateRoleDto, Role);

            await this.roleService.create(role);

            return {
                message: this.i18n.t('message.success.created', {args: {entity: 'Role'}}),
                data: null,
            };
        });
    }

    @ApiOperation({summary: 'Modify Role (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiBody({type: RoleDto})
    @HttpCode(HttpStatus.OK)
    @Patch('/modify/:roleId')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async modifyRole(@Param('roleId', ParseIntPipe) roleId: number, @Body() dto: RoleDto) {
        return CoreUtils.handleRequest(async () => {
            const existingRole = await this.roleService.findByPk(roleId);
            await this.classMapper.mutateAsync(dto, existingRole, RoleDto, Role);
            await this.roleService.modify(roleId, existingRole);
            return {
                message: this.i18n.t('message.success.modified', {args: {entity: 'Role'}}),
                data: null,
            };
        });
    }

    @ApiOperation({summary: 'Activate Role(s) (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiBody({type: Number, isArray: true, description: 'Array of Role IDs'})
    @HttpCode(HttpStatus.OK)
    @Patch('/activate')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async activateRole(@Body() ids: number[]) {
        return CoreUtils.handleRequest(async () => {
            await this.roleService.activate(ids);

            return {
                message: this.i18n.t('message.success.activated', {args: {entity: 'Role'}}),
                data: null,
            };
        });
    }

    @ApiOperation({summary: 'Deactivate Role(s) (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @ApiBody({type: Number, isArray: true, description: 'Array of Role IDs'})
    @HttpCode(HttpStatus.OK)
    @Patch('/deactivate')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async deactivateRole(@Body() ids: number[]) {
        return CoreUtils.handleRequest(async () => {
            await this.roleService.deactivate(ids);

            return {
                message: this.i18n.t('message.success.deactivated', {args: {entity: 'Role'}}),
                data: null,
            };
        });
    }

    @ApiOperation({summary: 'Get role details (SUPER_ADMIN only)'})
    @ApiBearerAuth()
    @HttpCode(HttpStatus.OK)
    @Get('/details/:roleId')
    @UseGuards(JwtAuthGuard, AuthorityGuard)
    @RequireAuthorities('SUPER_ADMIN')
    async getRoleDetails(@Param('roleId', ParseIntPipe) roleId: number) {
        return CoreUtils.handleRequest(async () => {
            const existingRole = await this.roleService.findByPk(roleId);

            return {
                message: this.i18n.t('message.success.retrieved', {args: {entity: 'Role'}}),
                data: await this.classMapper.mapAsync(existingRole, Role, RoleDto),
            };
        });
    }

    @ApiOperation({summary: 'Get roles in table format (SUPER_ADMIN only)'})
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

            const pagination = await this.roleService.paginate(
                {
                    page,
                    limit,
                    route: `/api/v1/role`,
                },
                where,
            );

            const result = await this.classMapper.mapArrayAsync(
                pagination.items,
                Role,
                RoleDto,
            );

            return {
                message: this.i18n.t('message.success.retrieved', {args: {entity: 'Role paginated list'}}),
                data: new Pagination(result, pagination.meta, pagination.links),
            };
        });
    }
}

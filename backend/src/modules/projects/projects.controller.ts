import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { CreateProjectDto } from './dto/create-project.dto';
import {
  FeatureProjectDto,
  PublishProjectDto,
  ReorderProjectsDto,
} from './dto/project-actions.dto';
import { QueryProjectDto } from './dto/query-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectsService } from './projects.service';

@ApiTags('Projects')
@Controller()
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get('projects')
  @ApiOperation({ summary: 'List published projects (Public)' })
  findPublic(@Query() query: QueryProjectDto) {
    return this.projectsService.findPublic(query);
  }

  @Get('projects/:slug')
  @ApiOperation({ summary: 'Get published project detail by slug (Public)' })
  findPublicBySlug(@Param('slug') slug: string) {
    return this.projectsService.findPublicBySlug(slug);
  }

  @Get('admin/projects')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List all projects (Admin)' })
  findAdmin(@Query() query: QueryProjectDto) {
    return this.projectsService.findAdmin(query);
  }

  @Post('admin/projects')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a project (Admin)' })
  create(@Body() dto: CreateProjectDto) {
    return this.projectsService.create(dto);
  }

  @Patch('admin/projects/reorder')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Reorder projects (Admin)' })
  reorder(@Body() dto: ReorderProjectsDto) {
    return this.projectsService.reorder(dto);
  }

  @Get('admin/projects/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get project by ID (Admin)' })
  findAdminById(@Param('id', ParseUUIDPipe) id: string) {
    return this.projectsService.findAdminById(id);
  }

  @Patch('admin/projects/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a project (Admin)' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProjectDto,
  ) {
    return this.projectsService.update(id, dto);
  }

  @Patch('admin/projects/:id/publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Publish or unpublish a project (Admin)' })
  publish(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: PublishProjectDto,
  ) {
    return this.projectsService.publish(id, dto);
  }

  @Patch('admin/projects/:id/feature')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Feature or unfeature a project (Admin)' })
  feature(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: FeatureProjectDto,
  ) {
    return this.projectsService.feature(id, dto);
  }

  @Delete('admin/projects/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a project (Admin)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.projectsService.remove(id);
  }
}


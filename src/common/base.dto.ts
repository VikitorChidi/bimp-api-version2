import { AutoMap } from '@automapper/classes';

export class EntityDto {
  @AutoMap(() => Number)
  id: number;

  @AutoMap(() => Number)
  tenantId?: number;

  @AutoMap(() => Number)
  version?: number;

  @AutoMap(() => String)
  status?: string;

  @AutoMap(() => Date)
  createdAt?: Date;

  @AutoMap(() => Date)
  updatedAt?: Date;

  @AutoMap(() => String)
  createdBy?: string;

  @AutoMap(() => String)
  updatedBy?: string;
}

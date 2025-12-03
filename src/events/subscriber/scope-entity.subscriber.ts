import {
  EventSubscriber,
  EntitySubscriberInterface,
  InsertEvent,
  UpdateEvent,
  SoftRemoveEvent,
} from "typeorm";
import { ScopeEntity } from "@common/scope.entity";
import { Injectable } from "@nestjs/common";
import { EntityScope } from "@common/enumerations/entity_scope.enum";
import { AsyncContextService } from "@async-local-storage/async-context/async-context.service";
import { LoggerService } from "@common/logger/logger.service";

@Injectable()
@EventSubscriber()
export class ScopeEntitySubscriber
  implements EntitySubscriberInterface<ScopeEntity>
{
  constructor(
    private readonly asyncContext?: AsyncContextService,
    private readonly logger?: LoggerService,
  ) {
    // TypeORM may instantiate subscribers directly (outside Nest DI),
    // in which case dependencies may be undefined. Be defensive here.
    if (this.logger && typeof this.logger.setContext === 'function') {
      this.logger.setContext(ScopeEntitySubscriber.name);
    }
  }

  // Minimal tenant shape used inside subscriber (avoid depending on full Tenant entity)
  // (no `type` declaration at member scope — use inline object types instead)

  private getTenantFromContext(): { id: number; subTenantId?: number | null } {
    if (!this.asyncContext || typeof this.asyncContext.get !== 'function') {
      throw new Error('AsyncContextService not available in ScopeEntitySubscriber; ensure AsyncLocalStorageModule is imported and AlsMiddleware runs before DB operations');
    }

    const tenantObj = this.asyncContext.get<any>("tenant");
    if (tenantObj && typeof tenantObj.id === "number") {
      return { id: tenantObj.id, subTenantId: tenantObj.subTenantId ?? null };
    }

    const tenantId = this.asyncContext.get<number | null>("tenantId");
    const subTenantId = this.asyncContext.get<number | null>("subTenantId");

    const parsedTenantId = tenantId ? Number(tenantId) : null;
    if (!parsedTenantId) {
      throw new Error("AsyncContext missing tenant — ensure AlsMiddleware (AsyncLocalStorage) is executed before request reaches TypeORM");
    }

    return { id: parsedTenantId, subTenantId: subTenantId ?? null };
  }

  /**
   * Only listen to entities that extend ScopeEntity
   */
  listenTo() {
    return ScopeEntity;
  }

  /**
   * Before INSERT:
   * - Inject tenantId automatically
   * - Inject subTenantId if entityScope = SUB_TENANT
   * - Enforce scope rules
   */
  beforeInsert(event: InsertEvent<ScopeEntity>) {
    const entity = event.entity;
    if (!entity) return;

    const tenant = this.getTenantFromContext();

    // 🔥 Inject tenantId automatically
    entity.tenantId = tenant.id;

    // 🔥 Enforce scope rules
    this.applyScopeRules(entity, tenant, "INSERT");
  }

  /**
   * Before UPDATE:
   * - Prevent tenantId change
   * - Enforce sub-tenant rules for SUB_TENANT entities
   */
  beforeUpdate(event: UpdateEvent<ScopeEntity>) {
    const entity = event.entity;
    if (!entity) return;

    const tenant = this.getTenantFromContext();

    // ❌ Prevent malicious tenantId override
    if (event.databaseEntity?.tenantId !== tenant.id) {
      throw new Error(
        `Tenant mismatch: entity belongs to tenant ${event.databaseEntity?.tenantId}, but context = ${tenant.id}`
      );
    }

    // 🔥 Enforce scope rules
    this.applyScopeRules(entity as ScopeEntity, tenant, "UPDATE");
  }

  /**
   * Before SOFT DELETE:
   * - Prevent deleting entities outside current tenant
   */
  beforeSoftRemove(event: SoftRemoveEvent<ScopeEntity>) {
    const entity = event.entity;
    if (!entity) return;

    // read lightweight tenant id directly from store (don't require full tenant object)
    if (!this.asyncContext || typeof this.asyncContext.get !== 'function') {
      // If async context is not available, we cannot validate; be defensive and allow operation to proceed
      return;
    }
    const tenantId = this.asyncContext.get<number | null>("tenantId");
    if (!tenantId) return;

    if (entity.tenantId !== tenantId) {
      throw new Error(
        `Forbidden soft-delete: entity is tenant ${entity.tenantId}, but context = tenant ${tenantId}`
      );
    }
  }

  /**
   * Apply entity scope rules
   */
  private applyScopeRules(
    entity: ScopeEntity,
    tenant: { id: number; subTenantId?: number | null },
    action: "INSERT" | "UPDATE"
  ) {
    switch (entity.entityScope) {
      case EntityScope.GLOBAL:
        // GLOBAL entities must NOT have tenantId or subTenantId
        entity.tenantId = null;
        entity.subTenantId = null;
        break;

      case EntityScope.TENANT:
        // TENANT scope: must have tenantId, must NOT have subTenantId
        entity.tenantId = tenant.id;
        entity.subTenantId = null;
        break;

      case EntityScope.SUB_TENANT:
        // SUB_TENANT: must have both tenantId and subTenantId
        if (!tenant.subTenantId) {
          throw new Error(
            `SUB_TENANT entity cannot be ${action} because subTenantId is missing in AsyncContext`
          );
        }
        entity.tenantId = tenant.id;
        entity.subTenantId = tenant.subTenantId;
        break;

      case EntityScope.NOT_SPECIFIED:
      default:
        throw new Error(
          `EntityScope NOT_SPECIFIED is not allowed. Please set entityScope on entity: ${entity.constructor.name}`
        );
    }
  }
}

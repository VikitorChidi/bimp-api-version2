import { DatabaseAction } from '@common/enumerations/db_action.enum';

/**
 * Design pattern: Strategy
 */
export interface ValidationStrategy<T> {
  validate(data: T, action: DatabaseAction): void;
}

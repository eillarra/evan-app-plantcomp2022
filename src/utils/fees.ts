import type { EvanFee } from '@evan/types';

import type { FeeRow } from '@/types/plantcomp';

const formatPrice = (value: number): string => `${value} EUR`;

/**
 * Turn the event's fees into table rows.
 *
 * @param fees The event fees from Evan.
 * @returns One row per fee type.
 */
export function feeRows(fees: readonly EvanFee[]): FeeRow[] {
  return fees.map((fee) => ({
    type: fee.type,
    label: fee.notes || fee.type,
    early: fee.early_value === null ? null : formatPrice(fee.early_value),
    late: formatPrice(fee.value),
  }));
}

/**
 * Check whether the fee table needs an early registration column.
 *
 * @param rows The fee rows.
 * @returns True when at least one fee has an early price.
 */
export function hasEarlyFees(rows: readonly FeeRow[]): boolean {
  return rows.some((row) => row.early !== null);
}

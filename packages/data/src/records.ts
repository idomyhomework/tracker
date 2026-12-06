/** Fields every stored record carries, so cloud sync (last write wins) needs no migration. */
export interface BaseRecord {
  id: string;
  /** Epoch milliseconds. */
  createdAt: number;
  /** Epoch milliseconds; bumped on every update. */
  updatedAt: number;
  /** Epoch milliseconds when soft-deleted; null while the record is live. */
  deletedAt: number | null;
}

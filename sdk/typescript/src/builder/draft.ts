/**
 * The root of every generated draft.
 *
 * A draft is an immutable record of the members an author has written so far. The generated
 * subclasses add one setter per property; each setter calls {@link Draft.set}, which returns a
 * new draft and leaves this one unchanged.
 */

/** Where one block (page, band, element) holds other blocks, as `generated/drafts.ts` states it. */
export type BlockInfo = {
  /** The identifier prefix: a literal, or `kind` for "the node's own kind". */
  readonly idPrefix: string;
  /** The members holding child blocks, and which block each child is. */
  readonly children: readonly { readonly member: string; readonly child: string }[];
};

/** An immutable draft of one block. */
export abstract class Draft {
  /** The members the author wrote. */
  public readonly members: Readonly<Record<string, unknown>>;
  /** The block this draft is: `page`, `band` or `element`. */
  public readonly block: string;
  /** The discriminating `kind` value, or `undefined` for a block with none. */
  public readonly kind: string | undefined;

  /**
   * @param members The members written so far.
   * @param block The block name.
   * @param kind The discriminant, when the block has one.
   */
  protected constructor(members: Readonly<Record<string, unknown>>, block: string, kind: string | undefined) {
    this.members = Object.freeze({ ...members });
    this.block = block;
    this.kind = kind;
  }

  /**
   * A copy of this draft with one member replaced.
   *
   * @param key The wire key.
   * @param value The new value.
   * @returns The new draft.
   */
  protected set(key: string, value: unknown): this {
    return this.rebuild({ ...this.members, [key]: value });
  }

  /**
   * A draft of the same class over other members.
   *
   * @param members The members.
   * @returns The new draft.
   */
  protected rebuild(members: Readonly<Record<string, unknown>>): this {
    return new (this.constructor as new (members: Readonly<Record<string, unknown>>) => this)(members);
  }
}

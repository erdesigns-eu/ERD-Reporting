/** Proposes identifiers for nodes whose author wrote none, in document order. */
export class IdentifierScope {
  readonly #used: Set<string>;
  readonly #counters = new Map<string, number>();

  /** @param used Identifiers the author wrote; they are never proposed. */
  public constructor(used: ReadonlySet<string>) {
    this.#used = new Set(used);
  }

  /**
   * The next free `<prefix>-<n>`.
   *
   * @param prefix A prefix that starts with a letter.
   * @returns An identifier no node of the scope uses.
   */
  public next(prefix: string): string {
    let count = this.#counters.get(prefix) ?? 0;
    let id: string;
    do {
      count += 1;
      id = `${prefix}-${count}`;
    } while (this.#used.has(id));
    this.#counters.set(prefix, count);
    this.#used.add(id);

    return id;
  }
}

// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder;

/** Which target kind fixes the size of a page: none (the page states its own), a label's media, or a receipt's roll. */
public enum PageSizing {
    /** The page states its own size. */
    NONE,
    /** The page is a label's: {@code Report.define} sizes it from the target's media. */
    LABEL,
    /** The page is a receipt's: {@code Report.define} gives it the width of the target's roll. */
    RECEIPT
}

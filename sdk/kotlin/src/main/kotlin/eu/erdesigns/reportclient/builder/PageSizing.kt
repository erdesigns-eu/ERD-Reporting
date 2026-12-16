// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder

/** Which target kind fixes the size of a page: none (the page states its own), a label's media, or a receipt's roll. */
enum class PageSizing {
    /** The page states its own size. */
    None,

    /** The page is a label's: `Report.define` sizes it from the target's media. */
    Label,

    /** The page is a receipt's: `Report.define` gives it the width of the target's roll. */
    Receipt,
}

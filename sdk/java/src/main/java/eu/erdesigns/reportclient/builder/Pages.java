// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder;

import eu.erdesigns.reportclient.builder.generated.ElementNode;
import eu.erdesigns.reportclient.builder.generated.PageDraft;

import java.util.List;

/**
 * {@code labelPage} and {@code receiptPage}: pages whose size the report's target fixes.
 *
 * <p>The engine refuses a label page that is not its media's size and a receipt page that is not the printable strip
 * of its roll ({@code LabelPageMatchesMedia}, {@code ReceiptPageMatchesPaper}). So the author of such a page states
 * no size: {@link Report#define} derives it from the target with the generated
 * {@link eu.erdesigns.reportclient.builder.generated.PageSize} and refuses a size the author states, since two sources
 * for one number can only disagree. A receipt page states its design height, which the engine leaves free. A DYMO
 * label page is sized from the engine's roll catalogue by the media's sku.
 */
public final class Pages {
    private Pages() {
    }

    /**
     * A label page: its width and height come from the target's media (millimetres, or the DYMO roll's printable
     * rectangle). Stating {@code width}, {@code height}, {@code paperKind} or {@code landscape} is refused by
     * {@link Report#define}.
     *
     * @param elements The elements placed directly on the page.
     * @return The page draft.
     */
    public static PageDraft labelPage(List<? extends ElementNode> elements) {
        return PageDraft.sized(PageSizing.LABEL, elements);
    }

    /**
     * A receipt page: its width comes from the target's roll and density; the height is the design height. Stating
     * {@code width}, {@code paperKind} or {@code landscape} is refused by {@link Report#define}.
     *
     * @param height The design height in points; the strip grows to the length of its data when the receipt renders.
     * @param elements The elements placed directly on the page.
     * @return The page draft.
     */
    public static PageDraft receiptPage(double height, List<? extends ElementNode> elements) {
        return PageDraft.sized(PageSizing.RECEIPT, elements).withHeight(height);
    }
}

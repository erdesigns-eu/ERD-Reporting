// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder;

import java.util.List;

/**
 * Where one block (page, band, element) holds other blocks, as the generated {@code Tables} state it.
 *
 * @param idPrefix The identifier prefix: a literal, or {@code "kind"} for "the node's own kind".
 * @param children The members holding child blocks, and which block each child is.
 */
public record BlockInfo(String idPrefix, List<Child> children) {
    /**
     * One member that holds child blocks.
     *
     * @param member The wire name of the list member.
     * @param child The block the list's items are ({@code page}, {@code band} or {@code element}).
     */
    public record Child(String member, String child) {
    }
}

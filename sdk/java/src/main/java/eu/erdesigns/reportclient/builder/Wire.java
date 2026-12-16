// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient.builder;

import java.util.Map;

/** A model value that is written into the template document as a JSON object. */
public interface Wire {
    /**
     * The members as the template document writes them.
     *
     * @return A new ordered map; the caller may modify it.
     */
    Map<String, Object> toWire();
}

// SPDX-License-Identifier: Apache-2.0

package eu.erdesigns.reportclient;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Protocol version 2: the request the binary reads on standard input and the result line it
 * answers.
 *
 * <pre>
 *   request  = manifest "\n" template data {reports} [password] EOF
 *   response = result-line "\n" document
 * </pre>
 */
public final class Protocol {
    public static final int VERSION = 2;

    /** Every output format the engine renders. */
    public static final List<String> FORMATS = List.of(
            "pdf", "docx", "xlsx", "html", "peppol", "facturx", "iso20022", "csv", "tsv", "json", "png", "jpeg", "webp",
            "zpl", "tspl", "epl2", "cpcl", "dymo", "escpos");

    private static final Set<String> IMAGE_FORMATS = Set.of("png", "jpeg", "webp");
    private static final List<String> MANIFEST_MEMBERS = List.of(
            "protocol", "sections", "format", "page", "options", "resources", "fonts", "locale",
            "timeZone", "styleSheet", "exportOptions", "parameters", "now", "signing",
            "signingProfile", "encryptionType");

    private Protocol() {
    }

    /** Host-side configuration; a request can never name these, least of all PEM paths. */
    public static final class Host {
        public String fontsPath;
        public String resourcesPath;
        public Map<String, Map<String, Object>> signingProfiles;
        public boolean signingProfilesSupported;

        public Host fontsPath(String value) {
            this.fontsPath = value;
            return this;
        }

        public Host resourcesPath(String value) {
            this.resourcesPath = value;
            return this;
        }

        public Host signingProfiles(Map<String, Map<String, Object>> value) {
            this.signingProfiles = value;
            return this;
        }

        public Host signingProfilesSupported(boolean value) {
            this.signingProfilesSupported = value;
            return this;
        }
    }

    /** A copy of any JSON value: an object, an array or a scalar. */
    private static Object deepCopy(Object value) {
        return Json.parse(Json.write(value));
    }

    private static byte[] jsonBytes(Object value, String what) {
        try {
            return Json.write(value).getBytes(StandardCharsets.UTF_8);
        } catch (RuntimeException error) {
            throw new ClientConfigException(what + " is not serialisable as JSON: " + error.getMessage());
        }
    }

    /** Builds the whole protocol-2 request: the manifest line and its sections. */
    public static byte[] encode(RenderRequest request, Host host, String mode) {
        if (host == null) {
            host = new Host();
        }
        String format = request.format();

        if (request.template() == null) {
            throw new ClientConfigException(
                    "a template is required; templateId exists only on the Cloud transport");
        }
        if (request.page() != null && !IMAGE_FORMATS.contains(format)) {
            throw new ClientConfigException(
                    "page belongs to png, jpeg and webp; a " + format + " render carries every page");
        }
        if (request.options() != null && !IMAGE_FORMATS.contains(format)) {
            throw new ClientConfigException(
                    "options belongs to png, jpeg and webp; a " + format + " render takes none");
        }
        if (request.password() != null) {
            if (!format.equals("xlsx")) {
                throw new ClientConfigException(
                        "a password belongs to xlsx; a " + format + " render takes none");
            }
            if (request.password().isEmpty()) {
                throw new ClientConfigException("a password must not be empty");
            }
        }
        if (request.encryptionType() != null && request.password() == null) {
            throw new ClientConfigException("encryptionType needs a password");
        }

        Map<String, Object> signingMember = null;
        if (request.signingProfile() != null) {
            if (!format.equals("pdf")) {
                throw new ClientConfigException(
                        "a signing profile belongs to pdf; a " + format + " render cannot be signed");
            }
            if ("binary".equals(mode)) {
                Map<String, Object> profile = host.signingProfiles == null
                        ? null
                        : host.signingProfiles.get(request.signingProfile());
                if (profile == null) {
                    throw new ClientConfigException("no signing profile \"" + request.signingProfile()
                            + "\" is configured for the binary");
                }
                signingMember = RenderRequest.copy(profile);
            } else if (!host.signingProfilesSupported) {
                throw new UnsupportedCapabilityException(
                        "signingProfile", "the installed server does not advertise signing profiles", mode);
            }
        }

        byte[] templateBytes = jsonBytes(request.template(), "the template");
        byte[] dataBytes = jsonBytes(request.data() == null ? Json.obj() : request.data(), "data");

        Map<String, Object> sections = Json.obj(
                "template", templateBytes.length,
                "data", dataBytes.length);

        java.util.List<byte[]> reportBytes = new java.util.ArrayList<>();
        Map<String, Object> reports = request.reports();
        if (reports != null && !reports.isEmpty()) {
            Map<String, Object> sizes = Json.obj();
            for (Map.Entry<String, Object> entry : reports.entrySet()) {
                Map<String, Object> report = Json.asObject(entry.getValue());
                if (report == null) {
                    throw new ClientConfigException("the subreport \"" + entry.getKey() + "\" is not an object");
                }
                if (report.size() == 1 && report.get("templateId") != null) {
                    throw new UnsupportedCapabilityException(
                            "reports.templateId",
                            "a subreport by template id is a Cloud feature; send the template itself",
                            mode);
                }
                byte[] bytes = jsonBytes(report, "the subreport \"" + entry.getKey() + "\"");
                reportBytes.add(bytes);
                sizes.put(entry.getKey(), bytes.length);
            }
            sections.put("reports", sizes);
        }

        byte[] passwordBytes = request.password() == null
                ? null
                : request.password().getBytes(StandardCharsets.UTF_8);
        if (passwordBytes != null) {
            sections.put("password", passwordBytes.length);
        }

        Map<String, Object> manifest = Json.obj(
                "protocol", VERSION,
                "sections", sections,
                "format", format);
        if (request.page() != null) {
            manifest.put("page", request.page());
        }
        if (request.options() != null) {
            // Passed through as given: a value range (dpi, quality) is the engine's decision.
            manifest.put("options", RenderRequest.copy(request.options()));
        }
        if (host.resourcesPath != null) {
            manifest.put("resources", host.resourcesPath);
        }
        if (host.fontsPath != null) {
            manifest.put("fonts", host.fontsPath);
        }
        for (String member : List.of("locale", "timeZone", "styleSheet", "exportOptions", "parameters", "now")) {
            Object value = request.values().get(member);
            if (value != null) {
                manifest.put(member, deepCopy(value));
            }
        }
        if (signingMember != null) {
            manifest.put("signing", signingMember);
        } else if (request.signingProfile() != null) {
            manifest.put("signingProfile", request.signingProfile());
        }
        if (request.encryptionType() != null) {
            manifest.put("encryptionType", request.encryptionType());
        }

        for (String member : manifest.keySet()) {
            if (!MANIFEST_MEMBERS.contains(member)) {
                throw new ClientConfigException("unknown manifest member \"" + member + "\"");
            }
        }

        byte[] manifestBytes = jsonBytes(manifest, "the manifest");
        int total = manifestBytes.length + 1 + templateBytes.length + dataBytes.length
                + reportBytes.stream().mapToInt(bytes -> bytes.length).sum()
                + (passwordBytes == null ? 0 : passwordBytes.length);
        byte[] requestBytes = new byte[total];
        int offset = 0;
        System.arraycopy(manifestBytes, 0, requestBytes, offset, manifestBytes.length);
        offset += manifestBytes.length;
        requestBytes[offset] = '\n';
        offset += 1;
        System.arraycopy(templateBytes, 0, requestBytes, offset, templateBytes.length);
        offset += templateBytes.length;
        System.arraycopy(dataBytes, 0, requestBytes, offset, dataBytes.length);
        offset += dataBytes.length;
        for (byte[] bytes : reportBytes) {
            System.arraycopy(bytes, 0, requestBytes, offset, bytes.length);
            offset += bytes.length;
        }
        if (passwordBytes != null) {
            System.arraycopy(passwordBytes, 0, requestBytes, offset, passwordBytes.length);
        }
        return requestBytes;
    }

    /** A decoded result line and the document it announced. */
    public record Decoded(Map<String, Object> line, byte[] document) {
    }

    /** Splits the binary's standard output into its result line and the document. */
    public static Decoded decodeStdout(byte[] stdout) {
        int newline = -1;
        for (int index = 0; index < stdout.length; index++) {
            if (stdout[index] == '\n') {
                newline = index;
                break;
            }
        }
        if (newline < 0) {
            throw new ClientConfigException("the renderer wrote no result line");
        }
        String text = new String(stdout, 0, newline, StandardCharsets.UTF_8);
        Map<String, Object> line;
        try {
            Object parsed = Json.parse(text);
            line = Json.asObject(parsed);
            if (line == null) {
                throw new ClientConfigException("the renderer's result line is not an object: " + text);
            }
        } catch (RuntimeException error) {
            if (error instanceof ClientConfigException config) {
                throw config;
            }
            throw new ClientConfigException("the renderer's result line is not JSON: "
                    + text.substring(0, Math.min(text.length(), 200)));
        }
        int start = newline + 1;
        int outputBytes = Json.asInt(line.get("outputBytes")) == null ? 0 : Json.asInt(line.get("outputBytes"));
        int end = start + outputBytes;
        if (stdout.length < end) {
            throw new ClientConfigException(
                    "the renderer promised " + outputBytes + " bytes but wrote " + (stdout.length - start));
        }
        byte[] document = new byte[outputBytes];
        System.arraycopy(stdout, start, document, 0, outputBytes);
        return new Decoded(line, document);
    }

    /** A refusal line, from the binary's standard error or a container's body. */
    public static Map<String, Object> parseDiagnostic(String text) {
        String trimmed = text == null ? "" : text.trim();
        if (trimmed.isEmpty()) {
            return null;
        }
        String firstLine = trimmed.split("\n")[0].trim();
        String candidate = firstLine.startsWith("{") ? firstLine : trimmed;
        try {
            Map<String, Object> parsed = Json.asObject(Json.parse(candidate));
            if (parsed != null) {
                return parsed;
            }
        } catch (RuntimeException ignored) {
            // Not JSON: the text is the detail.
        }
        return Json.obj("detail", trimmed.substring(0, Math.min(trimmed.length(), 500)));
    }

    /** The HTTP status a protocol exit code answers. */
    public static int statusForExit(int exitCode) {
        return switch (exitCode) {
            case 0 -> 200;
            case 2 -> 400;
            case 3, 4, 5 -> 422;
            default -> 500;
        };
    }
}

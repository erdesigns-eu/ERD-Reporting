<?php

/*
 * GENERATED FILE - DO NOT EDIT.
 * Generator: scripts/sdk-gen/generate.mjs (emitter: php), output Vocabulary/DiagnosticCode.php.
 * Source: vendor/tsvm/definitions/report-template.inc and report-defaults.inc, read through
 *   vendor/tsvm/documentation/03_contract/generated/report-template-model.json
 *   (input digest 851e27dbbf684f7c).
 * Regenerate with: node scripts/sdk-gen/generate.mjs
 */

declare(strict_types=1);

namespace ERDesigns\ReportClient\Builder\Generated\Vocabulary;

/** The wire values of DiagnosticCode. */
enum DiagnosticCode: string
{
    /** Template violates the report schema. */
    case TemplateSchema = 'ETEMPLATE_SCHEMA';

    /** Expression syntax is invalid. */
    case ExpressionSyntax = 'EEXPR_SYNTAX';

    /** Expression operand or argument type is invalid. */
    case ExpressionType = 'EEXPR_TYPE';

    /** Expression evaluation exceeded a limit. */
    case ExpressionLimit = 'EEXPR_LIMIT';

    /** Asset or font resolution failed. */
    case AssetResolve = 'EASSET_RESOLVE';

    /** Expression references an unknown function. */
    case ExpressionUnknownFunction = 'EEXPR_UNKNOWN_FUNCTION';

    /** Expression function arity is invalid. */
    case ExpressionArity = 'EEXPR_ARITY';

    /** Expression indexing is invalid. */
    case ExpressionIndex = 'EEXPR_INDEX';

    /** JSON5 input is invalid. */
    case TemplateJson5 = 'ETEMPLATE_JSON5';

    /** Template migration failed. */
    case TemplateMigration = 'ETEMPLATE_MIGRATION';

    /** Report pagination failed. */
    case Pagination = 'EPAGINATION';

    /** Asset resolution exceeded a limit. */
    case AssetLimit = 'EASSET_LIMIT';

    /** Render data violates a dataSchema. */
    case DataSchema = 'EDATA_SCHEMA';

    /** Page string table exceeded the wire format's index width. */
    case RenderStringTable = 'ERENDER_STRING_TABLE';

    /** Element kind has no renderer. */
    case RenderUnsupportedElement = 'ERENDER_UNSUPPORTED_ELEMENT';

    /** Path element's pathData is not valid SVG path syntax. */
    case RenderPathData = 'ERENDER_PATH_DATA';

    /** One string exceeded the byte length a side-table row can express. */
    case RenderStringTooLong = 'ERENDER_STRING_TOO_LONG';

    /** Image element named an asset the drawing backend did not adopt. */
    case RenderMissingAsset = 'ERENDER_MISSING_ASSET';

    /** This build ships no drawing backend. */
    case SinkUnavailable = 'ESINK_UNAVAILABLE';

    /** Drawing backend could not allocate the document's surface. */
    case SinkSurface = 'ESINK_SURFACE';

    /** Drawing backend could not decode or hold an asset's bytes. */
    case SinkBitmap = 'ESINK_BITMAP';

    /** Drawing backend could not build a typeface from a resolved face. */
    case SinkFont = 'ESINK_FONT';

    /** Drawing backend refused the page's geometry. */
    case SinkPageGeometry = 'ESINK_PAGE_GEOMETRY';

    /** Drawing backend could not replay the page's command buffer. */
    case SinkPageDraw = 'ESINK_PAGE_DRAW';

    /** Drawing backend could not close and encode the document. */
    case SinkDocument = 'ESINK_DOCUMENT';

    /** Drawing backend resolved no typeface for a text draw, so the document would carry no glyphs. */
    case SinkNoTypeface = 'ESINK_NO_TYPEFACE';

    /** Element content does not fit its frame and the element did not ask to be clipped. */
    case RenderOverflow = 'ERENDER_OVERFLOW';

    /** The engine could not measure a run's real advance because no typeface manager is available at all. */
    case RenderTypefaceUnavailable = 'ERENDER_TYPEFACE_UNAVAILABLE';

    /** A Pie or Donut series declared a color, which a radial chart cannot honour: it colours one hue per slice, not per series. */
    case RenderSeriesColor = 'ERENDER_SERIES_COLOR';

    /** A raster render asked for a page number the paginated document does not have. */
    case RenderPageRange = 'ERENDER_PAGE_RANGE';

    /** Template content, or a render request, disagrees with the template's target profile: bands or colour on a label, a page that is not the declared media's size, a job asked for in another language. */
    case TemplateTarget = 'ETEMPLATE_TARGET';

    /** The OOXML package could not be assembled: a ZIP entry the archive writer refused, an XML part that failed to build, or a part whose bytes exceed what the container can express. Named for the container rather than for Word, because the package writer is the part a spreadsheet emitter would share. */
    case OoxmlPackage = 'EOOXML_PACKAGE';

    /** A laid-out item could not be expressed in WordprocessingML: a path whose command list is empty after parsing, a table with no columns, or a chart kind with no mapping. */
    case DocxElement = 'EDOCX_ELEMENT';

    /** A resolved face could not be embedded in a DOCX: the bytes are not an individual Open Font Structure face, or the obfuscation could not read the first 32 bytes because the face is shorter than that. */
    case DocxFontEmbed = 'EDOCX_FONT_EMBED';

    /** A resolved asset's media type reaches no DOCX media part: an SVG or a WebP for which the host published no PNG companion. It names the page, the element and the asset identifier. */
    case DocxAssetMediaType = 'EDOCX_ASSET_MEDIA_TYPE';

    /** Drawing backend could not shape a right-to-left or bidi text draw, so it refused the draw rather than paint the run unshaped. */
    case SinkShaping = 'ESINK_SHAPING';

    /** A host-supplied style sheet is not a valid style sheet: a style is malformed, repeats an id, or a style of the merged sheet breaks a rule of the template's target. */
    case StyleSheet = 'ESTYLE_SHEET';

    /** A render request's parameters do not satisfy the template's declaration: `parameters` is not an object, a member names no declared parameter (a misspelt name is refused, not ignored), a declared parameter with no default and no allowNull was not supplied, a null was supplied without allowNull, or a value does not coerce to its parameter's type. */
    case Parameter = 'EPARAMETER';

    /** A subreport element could not be printed: the report it references is not supplied or does not validate, it is not a report a subreport may be (one paper page that declares no page header, no page footer and no page-level element, no vertical band, and reads no pagination), it names a report already being printed or sits deeper than the subreport depth limit, or the render would instantiate more subreports than the instance limit allows. Reported at the subreport element. */
    case SubreportResolve = 'ESUBREPORT_RESOLVE';

    /** A pdfContent element could not be printed: the PDF it names is not a PDF document, is encrypted, is damaged past what the reader can follow, uses a construct the importer does not read, holds more objects or pages than the render limits allow, has no page its pageRange selects, selects more than one page while embed is true, or is printed into a PDF/A export whose profile does not carry the imported document's own PDF/A identification (or the document states none). Reported at the pdfContent element. */
    case PdfContent = 'EPDF_CONTENT';

    /** The document could not be signed, or a signing request could not be honoured: the certificate or the private key of the request's `signing` is not a PEM the engine can read, the key is encrypted and the passphrase is absent or wrong, the key does not belong to the certificate, the signature does not fit the space reserved for it, this build ships no signing library, or the render is not a PDF (an image, a label or a DOCX cannot carry a signature). Reported without a pointer: the request, not a template node, is at fault. */
    case PdfSignature = 'EPDF_SIGNATURE';

    /** A render request's export options are not valid export options: a member is malformed or unknown, or the template with the request's options merged in breaks a rule of the export options (the pointer names the member of the request, under /exportOptions). */
    case ExportOptions = 'EEXPORT_OPTIONS';

    /** A workbook would exceed a limit Excel publishes: a sheet of more than 1,048,576 rows or 16,384 columns, or a cell of more than 32,767 characters. It names the limit and the sheet; nothing is truncated. */
    case XlsxLimit = 'EXLSX_LIMIT';

    /** The laid-out document could not be expressed in SpreadsheetML: a drawing element the scene builder cannot express (an element kind it refuses, an asset media type it cannot carry, a typeface or text shaping it cannot get, a text layout that is incomplete, a vocabulary value it does not know), a floating text box the drawing part cannot carry, a font name or number format code a cell cannot carry, a document with no pages, a page selection the document lacks or that is not ascending, a frame that is not finite or has a negative size, an item with no element, or a sheet name that cannot be made. Where a sheet is at fault it names the sheet by the page it starts at. */
    case XlsxElement = 'EXLSX_ELEMENT';

    /** A render request's password cannot protect the document: it is empty, it is longer than 255 Unicode code points (MS-OFFCRYPTO), it is not well-formed UTF-8 (a JavaScript string holding a lone surrogate arrives as such bytes), `encryptionType` is given without a password, or the format cannot carry a password (only an XLSX can). Reported without a pointer: the request, not a template node, is at fault. The detail never holds the password. */
    case OoxmlPassword = 'EOOXML_PASSWORD';

    /** The password-protected package could not be produced: the cryptographic library failed, or the compound-file container could not hold the encrypted package. Reported without a pointer. The detail never holds the password. */
    case OoxmlEncryption = 'EOOXML_ENCRYPTION';

    /** The laid-out document could not be expressed as HTML: a pdfContent item (another document's page is not drawn), a canvas opcode outside the translated set, or a colour kind other than a plain colour. A link whose address the writer's URL check refuses is dropped, not an error. */
    case HtmlElement = 'EHTML_ELEMENT';

    /** A resolved face could not be embedded in an HTML file: the backend has no bytes for it, it does not subset or the subset does not verify, it is not a single face, or one of its ascender or descender metrics exceeds the bound the baseline construction needs. It names the face. */
    case HtmlFontEmbed = 'EHTML_FONT_EMBED';

    /** A resolved face's OS/2 fsType forbids embedding it in a web page: restricted-license embedding is set, or bitmap-only embedding is. It names the face; there is no bypass. */
    case HtmlFontLicense = 'EHTML_FONT_LICENSE';

    /** An HTML file would exceed a limit of this engine: the finished file is over MAX_HTML_OUTPUT_BYTES, or one data URI (an image or an embedded face) is over MAX_HTML_DATA_URI_BYTES. It names the limit and, for a data URI, the asset or face; nothing is truncated or re-encoded. */
    case HtmlLimit = 'EHTML_LIMIT';

    /** A receipt would be longer than its target's maxLengthMm: the laid-out strip is taller than the limit, and the job is refused rather than cut short. Reported at the target, with the strip's length and the limit in the detail. */
    case ReceiptLength = 'ERECEIPT_LENGTH';

    /** A receipt prints text in one of the printer's own fonts (font: "printer:A" or "printer:B") and a character of that text is not in the target's code page. The page cannot encode it, and the job is refused rather than printing a substitute. Reported at /target/codePage, the member to change, with the element or table column that holds the text, the character (U+XXXX) and the code page in the detail; choose another codePage on the target, or draw the text as dots by using a font family instead of a printer font. */
    case ReceiptCharset = 'ERECEIPT_CHARSET';

    /** A barcode element's payment object could not be turned into a payload: a required field is empty, the IBAN fails its length or MOD 97-10 check, the amount is not a decimal euro amount with at most two decimals within 0.01 to 999999999.99, the BIC is missing where EPC069-12 makes it mandatory, the reference is not a valid ISO 11649 RF Creditor Reference or Belgian structured communication, a field is over its length, or the payload is over 331 bytes. Reported at the failing member of the payment object; the detail sentence says which rule. */
    case PaymentQr = 'EPAYMENT_QR';

    /** A block the engine needed could not be allocated, so the document was refused rather than truncated. */
    case OutOfMemory = 'EREPORT_OUT_OF_MEMORY';

    /** A barcode element's vin object could not be turned into a payload: the number is not exactly 17 characters, it holds a character outside the VIN alphabet (the capital letters and digits, never I, O or Q), or requireCheckDigit is set and position 9 is not the ISO 3779 check character. Reported at the failing member of the vin object; the detail sentence says which rule. */
    case Vin = 'EVIN';

    /** A barcode element's publication object could not be turned into a payload: the number is not the character count of its form, it holds a character outside the digits (or an ISSN's X), an ISBN does not start with 978 or 979, an ISMN with 9790, a check digit disagrees with the EAN-13 or ISSN rule, or the ISBN range message defines no registration group or registrant range for the number. Reported at the failing member of the publication object; the detail sentence says which rule. */
    case Publication = 'EPUBLICATION';

    /** A barcode element's pzn object could not be turned into a payload: the number is not the digit count of the chosen PZN form, it holds a character that is not a digit, it carries a check digit that disagrees with the modulo-11 rule, or the rule leaves a remainder of 10, which IFA never issues. Reported at the failing member of the pzn object; the detail sentence says which rule. */
    case Pzn = 'EPZN';

    /** A barcode element's identcode or leitcode object could not be turned into a payload: the number is not the digit count of its form (eleven for an Identcode, thirteen for a Leitcode, each with or without its check digit), it holds a character that is not a digit, or its check digit disagrees with the modulo-10 rule. Reported at the number member of the failed object; the detail sentence says which rule. */
    case DeutschePost = 'EDEUTSCHE_POST';

    /** A barcode element's sscc object could not be turned into a payload: the number is not the seventeen allocated digits (or eighteen with its check digit), it holds a character that is not a digit, or its check digit disagrees with the GS1 modulo-10 rule. Reported at the number member of the sscc object; the detail sentence says which rule. */
    case Sscc = 'ESSCC';

    /** A barcode element's cepnet object could not be turned into a payload: the number is not the eight CEP digits (or nine with its check digit), it holds a character that is not a digit, or its check digit disagrees with the Correios modulo-10 rule. Reported at the number member of the cepnet object; the detail sentence says which rule. */
    case Cepnet = 'ECEPNET';

    /** A Code 39 element's fullAscii text could not be turned into a Code 39 Extended payload: it holds a byte outside the 128 ASCII characters the extension defines. Reported at the fullAscii member of the element; the detail sentence says the rule. */
    case Code39Extended = 'ECODE39EXT';

    /** A Code 93 element's fullAscii text could not be turned into a Code 93 Extended payload: it holds a byte outside the 128 ASCII characters the extension defines. Reported at the fullAscii member of the element; the detail sentence says the rule. */
    case Code93Extended = 'ECODE93EXT';

    /** A barcode element's hibc object could not be turned into a HIBC Primary Data Structure: the LIC is not four characters, its first is not a capital letter, or a later one is not alphanumeric; the PCN is empty, longer than eighteen characters, or holds something other than capital letters and digits; or the U/M is not exactly one digit. Reported at the failing member of the hibc object; the detail sentence says which rule. */
    case Hibc = 'EHIBC';

    /** A barcode element's gs1DigitalLink object could not be turned into a GS1 Digital Link URI: the base URL is not an HTTPS origin, the element string is malformed, it has no AI 01, its GTIN's check digit is wrong, or an AI appears twice. Reported at the failing member of the gs1DigitalLink object; the detail sentence says which rule. */
    case Gs1DigitalLink = 'EGS1DL';

    /** A barcode element's postpac object could not be turned into a Swiss Post item barcode: the franking licence is not exactly eight digits, or the item number is not exactly eight digits or is the unused 00000000. Reported at the failing member of the postpac object; the detail sentence says which rule. */
    case PostPac = 'EPOSTPAC';

    /** A barcode element's swissQrBill object could not be turned into a Swiss Payments Code payload: the IBAN is not a CH or LI IBAN with a good MOD 97-10 check, a required creditor or debtor address field is empty or over its length, the country is not an ISO 3166-1 alpha-2 code, the amount is not a decimal from 0.00 to 999999999.99 with two decimals, the currency is neither CHF nor EUR, the reference type does not match the account (QRR needs a QR-IBAN and CHF, SCOR needs an IBAN, NON carries no reference), the QR reference is not 27 digits with a good modulo-10 recursive check, the Creditor Reference is not ISO 11649, a text field holds a character outside the QR-bill's Latin set or is over its length, or the finished payload is over 997 bytes. Reported at the failing member of the swissQrBill object; the detail sentence says which rule. */
    case SwissQrBill = 'ESWISSQR';

    /** A Peppol export's mapping is not an object, names a term the SSoT does not know, names a fixed term the engine owns (BT-23 or BT-24), opens a repeated group without a source, or holds a member whose shape the mapping grammar does not admit. Reported at the offending member under /exportOptions/peppol/mapping; the detail sentence says which rule. */
    case PeppolMapping = 'EPEPPOL_MAPPING';

    /** A Peppol mapping or the derived document is missing a mandatory business term or group, or a mandatory member of a group it opened. Reported with the missing BT-/BG- identifier as the term and the pinned rule identifier in the detail. */
    case PeppolMandatory = 'EPEPPOL_MANDATORY';

    /** A Peppol amount the data supplied disagrees with the amount the engine derived from the line, allowance, charge or VAT values, or an arithmetic rule (R040, R046, BR-CO-10 and the other totals) failed. The detail names the supplied and computed exact decimals. */
    case PeppolArithmetic = 'EPEPPOL_ARITHMETIC';

    /** A Peppol cross-field business rule failed: a VAT category family, a document or line period, an allowance or charge shape, a payment instruction, or a preceding-invoice reference. The term names the BT-/BG- identifier and the detail the pinned rule identifier and sentence. */
    case PeppolRule = 'EPEPPOL_RULE';

    /** A mapped Peppol value has the wrong shape or spelling: an empty string, an array or object where a scalar is required, a date that is not YYYY-MM-DD, a code outside its list, a number with more than fifteen significant digits, or text outside the XML character set. Reported at the term's mapping member. */
    case PeppolValue = 'EPEPPOL_VALUE';

    /** A Peppol model limit was exceeded: more invoice lines, allowance groups, VAT breakdowns or document bytes than the engine bounds admit. Nothing is truncated; the detail names the limit. */
    case PeppolLimit = 'EPEPPOL_LIMIT';

    /** embedPdf requested a PDF rendition that the report renderer refused, or the attachment's file name, description or base64 payload could not be formed. The detail carries the renderer's own diagnostic code or the offending name. */
    case PeppolAttachment = 'EPEPPOL_ATTACHMENT';

    /** A PDF/A conformance level the document cannot meet: an impossible combination of level and structure, or a level that contradicts the attachment the file carries. Reported before composition; nothing is written with a conformance claim it does not meet. */
    case PdfAConformance = 'EPDF_A_CONFORMANCE';

    /** An embedded file specification is invalid: its name is empty or repeated, its MIME type is empty, or its relationship is not one PDF/A-3 allows. Reported with the offending attachment name. */
    case PdfEmbeddedFile = 'EPDF_EMBEDDED_FILE';

    /** The embedded files exceed a PDF limit: more than MAX_PDF_EMBEDDED_FILES, one file over MAX_PDF_EMBEDDED_FILE_BYTES, or their total over MAX_PDF_EMBEDDED_TOTAL_BYTES. Nothing is truncated. */
    case PdfEmbeddedLimit = 'EPDF_EMBEDDED_LIMIT';

    /** A Factur-X mapping is not an object, names a term the SSoT does not know, names a fixed term the engine owns, opens a repeated group without a source, or holds a member whose shape the mapping grammar does not admit. Reported under /exportOptions/facturX/mapping; the detail says which rule. */
    case FacturXMapping = 'EFACTURX_MAPPING';

    /** The Factur-X profile cannot carry the invoice: an element its schema requires has no source in the business-term model. */
    case FacturXProfile = 'EFACTURX_PROFILE';

    /** A Factur-X request fixes exportOptions.pdf.pdfACompatibility at a level other than pdfA3b, or the template cannot be carried as PDF/A-3b. The format supplies pdfA3b and never writes a different claim. */
    case FacturXConformance = 'EFACTURX_CONFORMANCE';

    /** The Factur-X CII D22B document could not be written: a business term has no CII path or a group is not one CII admits, or the derivation or EN 16931 validation stage refused the document. Reported with the term and, when the stage has one, its rule. */
    case FacturXCii = 'EFACTURX_CII';

    /** The PDF rendition failed, the factur-x.xml attachment could not be formed, or its relationship, MIME type or name is invalid. The detail carries the renderer code or the offending name. */
    case FacturXAttachment = 'EFACTURX_ATTACHMENT';

    /** A Factur-X limit was exceeded: the CII XML is over MAX_FACTURX_XML_BYTES, or the derivation stage refused a model over a Peppol model limit (lines, allowances and charges, VAT breakdowns, decimal size). A PDF embedded-file limit arrives as EFACTURX_ATTACHMENT with (EPDF_EMBEDDED_LIMIT) in the detail. Nothing is truncated. */
    case FacturXLimit = 'EFACTURX_LIMIT';

    /** A tabular export names no table, names one the laid-out document does not contain, names an element that is not a table or a cross-tab (which is a matrix, not a record set), names a table with no columns, or names an id that more than one element of the template and its subreports carries, so the projection would be ambiguous; or a JSON value cannot be represented (NaN or an infinity, a string that is not well-formed UTF-8, a value nested deeper than the serializer allows). */
    case TabularSource = 'ETABULAR_SOURCE';

    /** A tabular export would exceed a limit of this engine: the selected table has more than MAX_TABULAR_COLUMNS columns or more than MAX_TABULAR_ROWS data, header and total rows, a cell is longer than MAX_TABULAR_CELL_BYTES, or the finished file is over MAX_TABULAR_OUTPUT_BYTES. Nothing is truncated. */
    case TabularLimit = 'ETABULAR_LIMIT';

    /** A tab-separated cell contains a tab, a carriage return or a line feed. TSV is unquoted, so the character cannot be represented without changing the row; the render is refused rather than silently corrupting the table. */
    case CsvCell = 'ECSV_CELL';

    /** The exportOptions.tabular block states a member that does not apply to the requested delimited format: quote on TSV or JSON, nullText, lineEnding, bom or formulaGuard on JSON, header on JSON, or typedValues or pretty on CSV or TSV. */
    case CsvFormat = 'ECSV_FORMAT';

    /** A JSON tabular export cannot name its columns as object members: a column id is empty, or two columns of the selected table have the same id. */
    case JsonColumn = 'EJSON_COLUMN';

    /** A PDF export cannot be made to conform to the profile its export options name: this build does not write that profile yet, or the document holds a construct the profile forbids and the export asked to refuse it. Reported before anything is written; the detail names the profile or the construct. */
    case PdfConformance = 'EPDF_CONFORMANCE';

    /** An ISO 20022 mapping is missing, is not an object, names a member the message does not have, or holds a member whose shape the mapping grammar does not admit (a group without a source, a value that is neither a string nor a number). Reported under /exportOptions/iso20022/mapping; the detail says which rule. */
    case Iso20022Mapping = 'EISO20022_MAPPING';

    /** The payment data breaks a rule of the message: a mandatory value is absent, a value has the wrong format, length, character set or code, or a cross-field rule failed (an amount outside 0.01 to 999999999.99 EUR, an invalid IBAN, BIC, RF reference or creditor identifier, a mandate without its signing date, a structured and an unstructured remittance together). The pointer names the offending member; nothing is written. */
    case Iso20022Value = 'EISO20022_VALUE';

    /** An ISO 20022 limit was exceeded: the written message is over its byte limit or a control sum exceeds the decimal budget. Nothing is truncated. */
    case Iso20022Limit = 'EISO20022_LIMIT';
}

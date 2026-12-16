# Issuing an offline licence

A licence is one Ed25519-signed token that a self-hosted container (`erd-report-server`) or a
standalone renderer (`erd-report-render`) reads at start. Nothing phones home: the signature is
checked against a public key pinned in the binary, so a customer's installation runs with no
outbound connection and no licence server. The two binaries verify the same token against the
same keys; the payload's `product` member is what keeps a licence for one from licensing the
other. Licences are created and issued by the
erdesigns.be admin panel; this page is the contract that panel implements.

The authoritative description of the format, including the verification rules, is
[`vendor/tsvm/documentation/14_reports/REPORT_SERVER_LICENCE.md`](../vendor/tsvm/documentation/14_reports/REPORT_SERVER_LICENCE.md).

## The model

| | |
|---|---|
| Unit | One licence per client, covering any number of containers and instances. Nothing counts them. |
| Function | **Informational.** The container verifies the token, prints the licensee and edition on every document, and reports a masked state, edition and window in its health answer (never the key or the licensee). It never refuses a render. |
| Without a valid licence | The installation runs in **evaluation**: full function, logged as unlicensed. |
| Purpose | Adoption first. A forged key or no licence still renders everything; only the licence is refused, never the work. |

The edition names the commercial terms the record carries:

| `edition` | Meaning |
|---|---|
| `standard` | Commercial licence for internal use. |
| `enterprise` | OEM: the licensee ships this rendering engine inside its own product. |

There is no third edition: an installation without a valid licence *is* the evaluation
installation, and `evaluation` is not something the panel issues.

## What the customer receives

1. **The licence key** — `ERDRS-XXXXX-XXXXX-XXXXX-XXXXX`, the panel's lookup handle and what an
   operator quotes to support. It is public, unique and permanent.
2. **The licence token** — the signed document that the container actually verifies. It carries
   the key, the licensee, the edition and the window.
3. **The two lines** that put the token in front of the container (see *Delivering the token*).

The key alone is not a licence: it carries no window and no signature, so a container that is
given only a key refuses it with that reason and runs in evaluation. Support looks a key up in
the panel and resends the token.

## The payload

One JSON object, signed byte for byte:

```json
{
  "type": "erd.report.licence/1",
  "kid": "erd-report-2026",
  "license_key": "ERDRS-1189X-TZQ6P-XVUDC-3DJNH",
  "licensee": {
    "company": "ACME BV",
    "vat": "BE0123456789",
    "email": "it@acme.example",
    "contact": "Dana Vos"
  },
  "product": "erd-report-server",
  "edition": "standard",
  "issued_at": "2026-11-01T00:00:00Z",
  "starts_at": "2026-11-01T00:00:00Z",
  "expires_at": "2027-11-01T00:00:00Z",
  "period": "1y",
  "features": ["pdf", "labels"],
  "notes": "Production rendering for ACME's order flow"
}
```

| Member | Required | Rule |
|---|---|---|
| `type` | yes | exactly `erd.report.licence/1` |
| `kid` | yes | the signing key's id; must be pinned in the build |
| `license_key` | yes | a key the panel issued: `ERDRS`, then eight payload and twelve check characters in base 34 |
| `licensee` | yes | object; `company` required, `vat`, `email` and `contact` optional |
| `product` | yes | exactly `erd-report-server` for the container or `erd-report-render` for the standalone renderer; the other binary, and a token that names no product, refuse it (`reason_code` `product`). Tokens issued before the 1.1.0 rename name `erd-report-serve` and are still accepted by the server. |
| `edition` | yes | `standard` or `enterprise`, matched case-insensitively and printed `Standard` / `Enterprise` |
| `issued_at` | yes | ISO-8601 with `Z` or an explicit offset |
| `starts_at` | yes | ISO-8601 with `Z` or an explicit offset; the window opens here |
| `expires_at` | yes | ISO-8601 with `Z` or an explicit offset; strictly after `starts_at` |
| `period` | no | `1y`, `5y`, `10y` or `custom`; carried for the record, not printed |
| `features` | no | array of strings; carried for the log, no behaviour today |
| `notes` | no | free text; not printed |

The window is inclusive on both ends and read against the container's clock, at the moment each
answer is given. A signed token whose window does not cover now is reported as `expired` or
`not_yet_valid` (with its edition and window), and the installation runs in evaluation.

## Signing

```text
token = "erdlic1." + base64url_nopad(payload_bytes) + "." + base64url_nopad(ed25519_sign(payload_bytes))
```

`base64url_nopad` is RFC 4648 §5 without `=` padding; the verifier refuses padding characters and
non-zero trailing bits, so encode canonically. The bytes you sign are the bytes you must store:
re-encoding the same data later with a different member order produces an unverifiable token.

A PHP implementation (the same shape the contract suite uses):

```php
$payload = json_encode($licence, JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
$signature = sodium_crypto_sign_detached($payload, $secretKey);   // 64-byte seed||public

$token = 'erdlic1.'
    . rtrim(strtr(base64_encode($payload), '+/', '-_'), '=')
    . '.'
    . rtrim(strtr(base64_encode($signature), '+/', '-_'), '=');
```

## The key

A key is 25 characters in five groups of five: the brand `ERDRS`, an eight-character payload whose
first character is the major version (`1`), and twelve characters of check. Payload and check are
base 34 — `ABCDEFGHJKLMNPQRSTUVWXYZ0123456789`, that is A-Z without `I` and `O` — and the check is
`HMAC-SHA256(secret, payload)`: the first eight digest bytes read as one big-endian 64-bit
number, written as twelve base-34 digits (surplus high digits dropped). Case and dashes are
ignored on both sides.

The engine recomputes the check from the key alone, so a key that no panel run produced is refused
offline: a typo or a hand-made key never reads as issued. The secret is the panel's `LicenceKeys`
secret, pinned in the container's licence profile
(`vendor/tsvm/erdtsvm/platform/desktop/report_server/licence_profile.cpp`), and it must be the same on
both sides or every genuine key reads as unissued. It is not a credential: it ships in the binary.
That is acceptable because the key is public by design and the Ed25519 token is what licenses a
server. Both products' secrets are set in `kProducts`.

Rules for the panel:

- Generate the key with the shared generator; never derive it from the customer, the order or the
  date, and never type the check characters in by hand.
- One key per licence, unique across products' key spaces (prefix included).
- It is public: it appears in the health answer and in support mail, so it must not be usable as
  authorisation on its own.

## Pinning the public key

The container checks the token against the keys compiled into it. The list is `kSigningKeys` in
`vendor/tsvm/erdtsvm/platform/desktop/report_server/licence_profile.cpp`, one `<kid>:<64 hex
characters>` entry per key; it holds the production key `erd-report-2026` (the shared
`erd_server_common` builds the pinned list from it with `pinnedLicenceKeys(profile, getenv)`).
A new key is a new entry in that array, never a replacement:

```cpp
constexpr std::array<std::string_view, 1> kSigningKeys{
    "erd-report-2026:<64 hex characters, the raw 32-byte Ed25519 public key>",
};
```

That change is an upstream change in ERD-TSVM, vendored here like any other. Adding a key is
preceded by a container release that carries it; a token issued before that release verifies
nowhere. The release path stages sources with `git archive HEAD`, so the pin must be committed
before the image is built.

## Verifying a build

`tests/renderer-licence.php` is the contract suite: twelve scenarios over the evaluation line, the
licensed line, the thirty-day reminder and every refusal. It signs its own tokens and mints its own
licence keys, so it runs against a *test-hook* build, which
`scripts/local-release/renderer-licence.sh` builds natively into `build/renderer-licence/` and
stamps with the vendored tree it came from. The release profile compiles those hooks out, so this
binary is a test build and never an asset. `scripts/predeploy.sh --full` runs the suite with
`--run-only` — the gate builds nothing — and fails when the binary is missing or was built from a
different vendored tree, rather than passing quietly.

## Delivering the token

| Where | Example |
|---|---|
| `ERD_REPORT_LICENSE` | `docker run -e ERD_REPORT_LICENSE="$TOKEN" …`, or in the renderer's environment |
| `ERD_REPORT_LICENSE_FILE` | `docker run -v /host/licence:/etc/erd-report/license …`, or in the renderer's environment |
| `/etc/erd-report/license` | the default path, read when neither variable is set |

A token is a bearer credential in the sense that anyone holding it can run the container licensed
to that client; treat it as such when mailing it, and do not put it in a public image. The key is
not a credential on its own.

## What the customer sees

A valid licence is silent at start. Every produced document prints one short line:

```text
erd-report-server 1.3.0: Licensed to ACME BV until 2027-11-01: Standard
```

The standalone renderer prints the same lines, with the same wording, on **standard error**
(`erd-report-render: Licensed to …`): its standard output carries the document. An embedding
service that owns that stream silences them with `ERD_REPORT_LICENCE_NOTICES=0`.

Inside its last thirty days the container adds a reminder at start and after every document:
`License expiry in 23 days.` — or `License expiry in 1 day.`, or `License expires today.` on the
final day. Without a valid licence, start and every document print:

```text
No valid license provided - Evaluation - for commercial license go to erdesigns.be
```

A refused token adds one `licence: <reason>` line at start, in the log only. The health answer
(`GET /`) is **masked**: it reports `licensed`, and a `license` object that is `null` when no
token is configured and otherwise carries `state` (`valid`, `expired`, `not_yet_valid` or
`invalid`; `evaluation` is the state of an installation with no valid licence, reported as
`license: null` and `licensed: false`) and, for a verified token, `edition` (as `Standard` /
`Enterprise`), `starts_at`, `expires_at` and `days_remaining`. Any state but `valid` adds a
stable `reason_code` (`format`, `kid`, `signature`, `product`, `key`, `file`, `memory`,
`expired`, `not_yet_valid`). It never carries the key, the licensee or the refusal sentence;
those stay in the log. See
[`REPORT_SERVER_HTTP.md`](../vendor/tsvm/documentation/14_reports/REPORT_SERVER_HTTP.md) and
[`REPORT_SERVER_LICENCE.md`](../vendor/tsvm/documentation/14_reports/REPORT_SERVER_LICENCE.md).

## Reissuing and expiry

Renewal is a new token with a later `expires_at` and the **same key**: the key identifies the
licence, the window describes the term. There is no revocation channel, because there is no
channel at all: a token that leaves the issuer's records stays verifiable until it expires. Keep
the key, `kid` and window in the customer's record — those are the three things the container
prints or reports.

## What the admin panel does

The panel is the issuer. It keeps one record per licence — key, `kid`, licensee (company, VAT,
email, contact), edition, `issued_at`, `starts_at`, `expires_at`, `period`, `features`, `notes`,
the order it belongs to, the signed payload bytes and the signature — and it stores the payload
bytes it signed, not a re-encoding of them, so a re-downloaded token is byte-identical.

It must:

- keep the Ed25519 private key in the application's secret store, never in a database column, a
  template or this repository;
- generate the key with the shared licence-key generator, so the engine's check accepts it;
- compute `expires_at` from `starts_at` and the period sold (`1y`, `5y`, `10y`, `custom`), and
  refuse a window that has already ended or an `expires_at` at or before `starts_at`;
- refuse an `edition` outside `standard` / `enterprise`, an empty `licensee.company` and an empty
  key;
- verify its own token with the pinned public key before it is stored or sent, so a malformed
  record never reaches a customer;
- hand over the token and the two `docker run` lines, and tell the customer to confirm with
  `GET /` (`"licensed":true` and `license.state` `valid`);
- look a licence up by its key, which is what a customer quotes to support;
- mail a renewal reminder as the window closes — the container logs the same thirty-day window, so
  the customer sees it even when the panel's mail is filtered;
- record a renewal as a new token with a later `expires_at` and the same key.

A staging environment should issue real tokens with a short window (days, not years) rather than a
second key; a token signed by a key that is not pinned in the release build verifies nowhere.

## Verifying a token before it ships

On a test-hook build, the engine answers with the licence state it derived:

```bash
ERD_REPORT_SERVER_TEST_LICENCE_KEY=<kid>:<public-key-hex> \
ERD_REPORT_LICENSE="$(cat acme-erd-report.licence)" \
ERD_REPORT_FONTS_DIR=fonts \
vendor/tsvm/erdtsvm/build/desktop/erd-report-server --health
```

A valid token answers `ok … - Licensed to ACME BV until 2027-11-01: Standard`; anything else
answers the evaluation line, and `GET /` carries the stable `reason_code` (the sentence is in the log). A release build ignores the test
hook, which is why this check is a development step and not a customer one.

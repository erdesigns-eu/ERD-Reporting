# Shipped fonts

The reporting binary never consults the fonts installed on the machine it runs on: a
template's `font` resolves against this directory first and against the renderer's built-in
DejaVu faces (Sans, Serif, Sans Mono) after that, so a report renders the same bytes on
every host. The Deploy workflow copies this tree to `~/erd-report-shared/fonts` and points
`RENDERER_FONTS_DIR` at it; the binary reads `index.json` and loads a family the first time
a template names it.

## Naming a font in a template

Write the family name exactly as `index.json` lists it, and pick the face with the `bold`
and `italic` flags:

```json
{ "kind": "text", "value": "'Total'", "font": "Source Sans 3", "bold": true, "size": 12 }
```

A family that is not in the index and not one of the built-in names (`sans-serif`, `serif`,
`monospace`, `DejaVu Sans`, `DejaVu Serif`, `DejaVu Sans Mono`) draws in DejaVu Sans. A
family without an italic (or bold) face draws the nearest face it does have.

## What is included

`manifest.json` lists every family with its licence, licence file, and the source and
SHA-256 of every file. The set is 130 families in 372 files:

- **Metric-compatible replacements** for the Microsoft core fonts: Arimo (Arial), Tinos
  (Times New Roman), Cousine (Courier New).
- **Sans**: Roboto, Open Sans, Lato, Montserrat, Source Sans 3, Noto Sans, Inter, Poppins,
  Nunito, Nunito Sans, Raleway, Work Sans, Ubuntu, Fira Sans, PT Sans, Barlow, Manrope,
  DM Sans, IBM Plex Sans, Titillium Web, Cabin, Josefin Sans, Quicksand, Rubik, Mulish,
  Karla, Heebo, Hind, Exo 2, Kanit, Archivo, Overpass, Red Hat Display, Red Hat Text,
  Public Sans, Libre Franklin, Assistant, Outfit, Plus Jakarta Sans, Figtree, Lexend,
  Urbanist, Sora, Jost, Be Vietnam Pro, Encode Sans, Asap, Catamaran, Varela Round,
  Comfortaa, Fredoka, Oswald, Questrial.
- **Serif**: Merriweather, Lora, Playfair Display, PT Serif, Libre Baskerville, EB Garamond,
  Crimson Text, Noto Serif, Source Serif 4, Cormorant Garamond, Spectral, Bitter, Domine,
  Vollkorn, Cardo, Gelasio, Old Standard TT, IBM Plex Serif, Roboto Slab, Zilla Slab, Arvo,
  Roboto Serif, Frank Ruhl Libre, Alegreya, Literata, Newsreader, DM Serif Display,
  DM Serif Text, Abril Fatface, Cinzel.
- **Monospace**: Source Code Pro, JetBrains Mono, Fira Code, Roboto Mono, Inconsolata,
  IBM Plex Mono, Ubuntu Mono, Noto Sans Mono, Space Mono, Courier Prime, DM Mono,
  Anonymous Pro.
- **Display and handwriting**: Bebas Neue, Anton, Lobster, Pacifico, Righteous, Caveat,
  Dancing Script, Great Vibes, Satisfy, Permanent Marker, Bangers, Alfa Slab One, Archivo
  Black, Luckiest Guy, Amatic SC, Indie Flower, Shadows Into Light, Sacramento, Kaushan
  Script, Courgette, Yellowtail, Lilita One, Teko, Russo One, Orbitron, Audiowide,
  Press Start 2P, Special Elite, Homemade Apple, Patrick Hand, Architects Daughter,
  Rock Salt.

Text families carry Regular, Bold, Italic and Bold Italic where the family has them; display
families carry what they publish. Every family is under the SIL Open Font License 1.1, the
Apache License 2.0 (Homemade Apple, Luckiest Guy, Permanent Marker, Roboto, Roboto Slab, Rock Salt, Satisfy, Special Elite, Yellowtail) or the Ubuntu Font Licence 1.0 (Ubuntu, Ubuntu Mono); `manifest.json` names each one's.
The licence text sits beside each family's files, and all three licences permit
redistribution and embedding in documents.

## Adding a family

1. Create `fonts/<FamilyDir>/` and put the `.ttf` or `.otf` files in it, with the licence
   text as `LICENSE.txt`. Static instances, one file per face; the binary does not select
   named instances of a variable font.
2. Add the family to `manifest.json` (family, directory, licence, licence file and source,
   and each file's face, byte size, SHA-256 and source).
3. Run `php bin/font-index.php --write` to regenerate `index.json`; the family name in the
   index is read from the files themselves, and it is what templates write.
4. Run `php tests/run.php`; it fails when the index or the manifest disagrees with the tree.
5. Commit and deploy. The Deploy workflow synchronises the whole directory, so a family
   removed here is removed from the host.

A customer-provided font goes through the same steps, provided its licence permits
redistribution and embedding in the documents the service produces.

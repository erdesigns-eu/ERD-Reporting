## Shared report examples

The canonical gallery is `ERD-TSVM/examples/reports/gallery/`. Read its README
before changing a design, its sample data or menu metadata. Treat `shared/examples/` as generated. All demo servers share these files.

From this repository root with Node 26 and sibling checkouts, run

```sh
node ../ERD-TSVM/scripts/sync-report-examples.mjs --write --reporting .
node ../ERD-TSVM/scripts/sync-report-examples.mjs --check --reporting .
```

Review local changes before writing. Run the full sync in ERD-TSVM for every
gallery change and include the generated files in each downstream release.

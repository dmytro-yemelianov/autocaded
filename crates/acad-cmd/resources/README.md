# Command data and help

`commands.json` is the canonical, versioned command/alias catalog, extracted from
the v0.4.3 Rust dispatcher. `build.rs` validates it and generates the identities
and metadata used by command dispatch. See [data-driven evolution](../../../docs/data-driven-evolution.md)
for its schema and localization plan.

`help.txt` holds the HELP pages. They were written for AutoCADED and describe
what this editor does. The original `ACAD.HLP` stays in the local corpus
(`corpus/System/ACAD.HLP`), where the docs cite it as evidence.

`report/help.rs` indexes backslash-delimited topic labels. Consecutive labels
(`DIM`/`DIMENSION`, `COLOR`/`COLORS`, `HELP`/`?`) share the following body.
Lines before the first label are a comment. RES/RESOLUTION use the SNAP page
because they alias SNAP in the recovered dispatcher. `tests/help.rs` covers all
57 dispatcher names, invalid-topic recovery and drawing/undo neutrality. When a
command changes, update its page; see the
[command audit](../../../docs/native-command-matrix.md).

`commands.json` and `hatch-patterns.json` are versioned, language-independent
catalogs. Their `source` fields record the implementation snapshot each entry
was extracted from; build scripts validate them and generate Rust lookup data.

`messages.json` is the single presentation catalog. Its schema version 1 uses
stable dotted keys, text-only named arguments, English templates and optional
Ukrainian templates. The shared build parser rejects duplicate/unknown JSON
fields and validates identity, argument, template and resource budgets before
generating typed Rust messages and static lookups. Templates support `{name}`,
`{{` and `}}`; substitution inserts arguments literally. Missing Ukrainian
uses the complete English entry. There is no runtime JSON formatter.
See [message contract](../../../docs/message-catalog-contract.md) for the exact
22-entry first slice and deferred consumer/translation work.

Command discovery fields (`category`, `availability`, `lineage`, `help_topic`,
`label_key`, and `summary_key`) are documented in
[command discovery](../../../docs/command-discovery.md). Category is current
presentation policy, software availability is implemented-slice availability,
and lineage refers specifically to the independent retained dispatcher-help
inventory. Presentation keys carry no duplicated summary prose.

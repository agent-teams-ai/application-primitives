# ADR-0001: private Behavior Revisions TEST profile

Status: selected for the owner-authorized TEST implementation; production
admission, publication and product adoption are not claimed.

The two independently specified A0 owner fixtures exercise a common
closed-set admission, change and incomplete-evidence contract, beyond
plain equality. The published historical TEST run 46075983829 exercised
the previous candidate at d9fa015. The actual owner source integrations
remain future adoption, not evidence of production use. Choose a single
owner-issued opaque string key scoped by a comparison contract and scope,
not an extra tuple identity or two formats. A1 exposes one synchronous
function. Explicit schema version and unknown reason are required.
Ordinary plain data only; no hostile object parser or persistence.

Use FMS v1.1 for the one real feature, with a small application layer,
a curated feature public surface and package entrypoint. There is no
selectable implementation, resource or Host in this package, so no
runtime GM graph. Use the published FMS and GM layout conformance gates
on actual source. Runtime dependencies are empty.

Candidate tool tuple: Foundation 4.0.3, FMS 0.4.4, Stack 0.4.0,
GM conformance 0.5.2, pnpm 11.20.0, Node 26.11.1. The Foundation
releases are published in one November 27 morning train. The newer 4.1.0/0.4.5 pair installed during preparation but failed the actual frozen install's default minimumReleaseAge policy. Select the newest observed age-eligible compatible pair instead; no policy exclusion or reduction is used. The actual installed tuple and strict checks must
qualify together. This is not the accepted central production caller.
Central #447 must follow its own protected route. No source or CI
policy bypass. B/C/D remain conditional independent decisions.

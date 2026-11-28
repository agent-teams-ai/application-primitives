# Proposed package contracts and qualification

Status: A has a selected private TEST contract; B/C/D remain design candidates, not accepted public APIs. Names and examples
describe the first useful scope; no code or production guarantees exist.
Review the [decision docket and estimates](../plans/implementation-plan.md)
before selecting a profile, and use [dependency architecture](dependencies-and-delivery.md).
Each package has an explicit stop rule. Unrelated profiles remain independent.

## A. Behavior Revisions — reference-set evidence

The selected private TEST API uses opaque string keys and flat contract,
revision and scope coordinates, as recorded in the [local TEST decision](../decisions/0001-behavior-revisions-test-profile.md)
and [consumer guide](consumer-usage.md). The tuple form below is retained
only as historical candidate rationale, not a supported input format.
Schema version 1 is explicit on both spec and snapshots; the unknown
observation reason remains explicit. No production API freeze or browser
qualification is claimed.

### Problem and ownership

Orchestrator RunPlan and policy snapshots, Runtime harness/config/tool bindings
and reviewer strategy have owner-specific identifiers. A product needs to
compare the *actual evidence* of two admitted behaviors, not just application
release version. Shared code may normalize, validate and compare reference
sets, but must never assign the domain identity, migrate a session, order
opaque revisions, decide compatibility, freeze current grants or claim that
the same LLM input reproduces output.

### First profile (A1)

Use a closed, bounded data-only reference set; no global registry or
fingerprint in A1. Candidate semantics (to freeze with real fixtures):

- Each reference key contains an explicit owning authority namespace, kind,
  and opaque subject ID. A set carries a consumer-owned comparison-contract
  identity and revision, plus comparison scope. The caller supplies one
  trusted comparison spec defining the exact required and optional key
  universe (disjoint lists with no duplicates); both sets must match its
  contract revision and scope. The owner must issue a new revision if
  that definition changes. The library cannot detect a reused owner
  revision. The owner issues an opaque scope binding, not a grant.
  Map existing owner references instead of replacing their types.
  Use distinct keys for requested and observed roles; do not add a
  separate role field or another identity model solely for this.
- A slot has a known exact revision string or an explicit unknown state.
  Missing required key, unknown revision and unsupported shape are distinct.
  For A1, a missing required key or undeclared key rejects admission; an
  explicitly unknown observation produces incomplete evidence. A missing
  optional key means known absence under this closed owner contract, not
  "we did not inspect it": use an explicit unknown entry for unobserved
  optional evidence. If membership is unbounded or capture is partial, the
  owner uses a versioned collection reference or an explicit coverage model;
  do not pretend a partial scan is a complete A1 set.
- Treat revision values as opaque, case-sensitive strings. Validate
  the closed shapes, spec membership and duplicate full keys. Never
  sort or mutate caller-owned arrays. For this synchronous trusted
  plain-data operation, a private normalized index and detached output
  suffice; no freeze/deep-clone framework or retained snapshot object.
  No locale-dependent sorting, delimiter collision or normalization alias.
- Set order is not semantic order. Compare tuple coordinates authority,
  kind, subject in that order using raw UTF-16 code-unit ordering.
  A bounded nested Map or sorted tuple comparison is sufficient; never
  concatenate ambiguous separators. Meaningful ordered tool/prompt
  sequences are represented by the owner's opaque revision. No general
  canonicalizer or graph traversal.
- Compare only exact keys. Absent/known is added, known/absent is removed,
  known/known is unchanged or changed by exact opaque string equality.
  Absent/absent optional keys need no result. If either side is explicitly
  unknown, report unknown rather than added/removed/unchanged, and mark
  the comparison incomplete. Known changes and incomplete evidence may
  coexist. Never report overall equality when incomplete. Structural
  equality is not semantic compatibility or current authorization.
- Initial fixture envelope candidate: at most 128 keys, bounded UTF-8
  identifiers (256 bytes per coordinate), bounded revision (512 bytes),
  a 128 KiB aggregate UTF-8 string budget independently for the spec
  and each snapshot (including all identity fields), and at most 128
  result entries. Validate counts before iteration and cheap string
  length ceilings before UTF-8 encoding. Validate spec membership and
  all limits before sorting. At most one result per present union key.
  Output only detached key and status in A1; no raw revision values,
  arbitrary user metadata or serialization. If a later real caller
  needs more, review the additive contract separately.
  Reject lone UTF-16 surrogates if strings cross a UTF-8 contract; do not
  silently replace them. A1 accepts trusted plain typed data after bounded
  validation, not arbitrary getters, Proxy, shared mutable memory or hostile
  objects; untrusted wire decode has its own strict owner adapter.
  No ambient clock, random value, database, I/O or async factory.

Illustrative API shape, not an API freeze:

```ts
type RevisionKey = Readonly<{
  authority: string;
  kind: string;
  subject: string;
}>;
type RevisionObservation =
  | Readonly<{ state: "known"; revision: string }>
  | Readonly<{ state: "unknown"; reason: "unobserved" | "unavailable" }>;
type RevisionEntry = Readonly<{
  key: RevisionKey;
  observation: RevisionObservation;
}>;
type RevisionSet = Readonly<{
  schemaVersion: 1;
  comparisonContract: Readonly<{ id: string; revision: string }>;
  scope: string;
  entries: readonly RevisionEntry[];
}>;
```

Primary operation: compareRevisionSets(spec, before, after) synchronously
validates the trusted plain spec and both snapshots, uses private bounded
indexes and returns detached comparison evidence or a typed refusal.
The spec contains contract id/revision, scope, requiredKeys and
optionalKeys. Compare both against this same spec. No retained snapshot,
opaque handle, cache or registry. Keep admission internal; publish it
only for a separate demonstrated capture use case. A simple bounded
Map/sort implementation suffices.
A serialized or caller-fabricated structural value must be validated again;
TypeScript types alone are not proof of provenance. Never export a
"compatible" boolean. Public input/output and failure types belong to the
feature; private indexing and sorting remain private. If serialization is required later, separately choose
a strict canonical input encoding and domain-separated digest. Reuse
[RFC 8785 JCS](https://www.rfc-editor.org/rfc/rfc8785.html) only for suitable
I-JSON data with known ordering, number and string semantics. Reject raw
duplicate JSON keys before canonicalization. A public digest of protected or
low-entropy prompts is unsafe; do not hash raw prompt, secret, personal or
tenant-sensitive data without explicit privacy design and keyed protection
where required. No digest of arbitrary JS objects; a fingerprint is not a grant.

### Exact comparison oracle

Use the selected owner key representation (D1), not a compatibility
layer for provisional key shapes. If the tuple is selected, compare
its coordinates as specified above. Either way the outcome contains
only the selected key and status; no opaque handle, generated
identity, current grant or compatibility verdict.

For an optional key the independently specified result is:

| Before / after | Absent | Known | Unknown |
| --- | --- | --- | --- |
| Absent | Omit | added | unknown |
| Known | removed | unchanged if equal, otherwise changed | unknown |
| Unknown | unknown | unknown | unknown |

Absent required keys always refuse, not one of the matrix results.
Unknown means incomplete regardless of other changes. Return one
ordered item for each present union key (including unchanged).
The result's complete flag means no unknown observations in that
union; it does not mean the owner proved all real-world behavior.
The compared result contains unchanged items too. A consumer
interested only in changed items can filter the result directly;
no second public diff/summarize helper is needed.
An empty allowed spec and two empty sets may yield complete with
no changes, never a claim of equivalent execution or authorization.
A positive test includes a changed key alongside an unknown key;
assert both outcomes, rather than reducing the whole comparison to
one boolean. Use exact status/key expectations, not an oracle computed
by the implementation.

### Implementation order

1. Inventory RunPlan and Runtime binding representations and actual comparison
   requirements; compare existing owner logic and GM descriptors. Write
   independently specified examples before choosing the public contract.
2. Implement bounded admission and immutable typed values; write deterministic
   comparison and typed errors. Use a single cohesive revision-evidence feature.
3. Qualify actual selected Node runtime(s) first. Add real browser
   execution and declaration checks only when claiming that profile;
   no browser toolchain merely to prove a portable TS design. Pack
   and run the same artifact where the selected environments support it. Use actual GM composition only where a fixture has real
   selectable behavior or lifecycle; do not fabricate two composition
   entries merely to exercise a fixed library call.
4. Review limits, privacy, equality semantics and old reader behavior;
   only then select any serialization or public version.

| Case | Independent expected result |
| --- | --- |
| Run fixture compares instructions I2 and strategy S3 recorded by P1 against I3 and S3 recorded by P2; plan identity itself is not a compared key | Instructions changed, strategy unchanged; promotion and authority remain owner-local |
| Runtime fixture captures requested harness H and observed binding B; after reconnect B is explicitly unknown | Incomplete, no "same" assertion or permission inferred; omitted required B is refused |
| Unordered keys reordered; same entries | No changed values, deterministic output |
| Duplicate entry/spec key, overlap of required and optional keys, wrong scope/contract revision, unsupported version, missing required key | Explicit refusal; a changed spec with a reused revision remains an owner contract violation |
| Unknown on both sides, known vs unknown | Incomplete with unknown evidence |
| Optional absent vs known, absent vs unknown | Added/removed only for known absence; unknown makes evidence incomplete |
| Mutate original array/entry after comparison | Detached result remains unchanged |
| Ambiguous separators, distinct owners, Unicode and limit boundary | No identity alias; exact documented order or refusal |
| Plain consumer without other primitives/GM installed; actual applicable GM alternate binding fixture | Same useful comparator behavior; bad wiring fails via existing CMS gate, no synthetic GM node for fixed comparator |

**Stop rule:** if owner typed references and simple local equality already
cover both useful seams, do not manufacture a shared library. Preserve the
owner contracts and record a no-package outcome.

## B. Portable Data — bounded logical transfer envelope

### Problem and ownership

For selected logical export/import, share the mechanics of describing
payloads and checking exact bytes. Product owners retain authorization,
resource identity, schema conversion, export selection, deletion epoch,
durable import receipts and atomic business mutation. Do not select a
replication protocol, design synchronization, implement backup/restore or
duplicate Extension Foundation OCI artifact admission. Coordinate the
public format with the separate offline-first workstream first.

### First profile (B1)

Start with bounded in-memory byte payloads, not paths or archive
extraction. Proposed typed envelope (not a wire-format commitment):

| Field | Meaning |
| --- | --- |
| manifest.schemaVersion | Exact envelope version 1 |
| manifest.exportId, owner | Bounded opaque owner-issued refs, not credentials |
| manifest.format | Owner format id/revision |
| manifest.digestAlgorithm | Exact sha256 in B1 |
| manifest.payloads | Unique descriptors: id, owner schema ref, byteLength, lowercase 64-hex digest |
| bundle.payloads | Matching unique id and actual Uint8Array bytes |

One envelope version and digest discriminator; no schema registry.
Creation computes lengths/digests. Logical IDs are unique, nonempty,
opaque strings, not paths. Order descriptors and payloads by raw
UTF-16 ordinal ID in both successful outputs. Reject unsupported or
extra fields in the closed B1 shape; no metadata extension in B1. Owner-specific metadata belongs in an ordinary owner payload; a
new manifest extension needs a separate demonstrated reader. No filesystem interpretation, recursive discovery,
or archive algorithm. The first API takes typed plain manifest/byte records;
a JSON wire encoding or archive format is a separate selected reader
contract. Untrusted JSON must be bounded and decoded by the owner using
an appropriate existing strict decoder; never verify a parsed value as proof
that original JSON bytes had no duplicates.

Candidate initial limits: 256 UTF-8 bytes per nonempty identity/schema
coordinate, 64 KiB aggregate metadata strings (including digests),
up to 64 payloads, individual payload at most 4 MiB, total at most
16 MiB. Count both manifest and byte-list entries before any allocation;
empty bundles are valid mechanical envelopes unless the owner requires
at least one payload. The selected wire decoder bounds encoded input
separately. Reject invalid Unicode and oversized strings before digest. Tune from fixtures before contract freeze.
B1 checks counts, metadata budget, safe integer sizes and total before
copying. Snapshot all manifest fields and bytes before asynchronous
digest work. Reject shared-backed, detached and unsupported input;
zero-length ordinary payloads are valid. Hash the view's bytes, not
its entire backing buffer. Trusted plain in-process input is the
contract; the owner bounds and decodes hostile transport bodies first.
Verify every expected payload against that owned copy and reject extra/
missing, duplicate, length or digest mismatch. No partial verified result on error.
Keep staging private until settlement. Prefer one owned copy per
payload and sequential digest calls. On success transfer ownership of
verified copies; retain no internal alias or extra full-bundle copy.
On failure expose no partial bundle. The trusted caller must not
mutate those bytes before consuming; stronger adversarial custody
requires re-verification or a separately qualified profile. Readonly
types cannot make bytes immutable. The 16 MiB logical limit is not an
RSS or concurrent request limit; the owner bounds concurrency and
qualification measures actual input, staging and digest memory.
Reject unsupported envelope version/digest algorithm, invalid schema
reference shapes and over-budget work before allocating large output.
Product schema support is checked by the import owner, not by a global
schema registry in B1. If accepting JSON text, bound and validate it
including duplicate keys and unknown required fields. Digest integrity
does not authenticate source or authorize import.

Proposed API: createBundle(input) snapshots actual admitted payload bytes
and returns a manifest plus matching owned payload copies, or refusal;
verifyBundle(bundle) validates the closed shape and complete matching
ID sets, then checks all lengths and digests. Both return normalized
manifest and owned payload copies, or refusal. No public staging object,
resource manager or redundant full-bundle copy. This is an in-memory
contract, not a serialized portable file format. In creation, callers
supply owner/format/export references and payload id/schema/bytes;
the envelope version, digest algorithm, lengths and digest values
are generated by B1. In verification, the received manifest is
untrusted data and must match the bytes. Do not repair descriptors,
silently drop extras, or offer a second permissive import operation.
A descriptor alone is not evidence that a payload was verified. Use a maintained SHA-256 implementation
(e.g. a supported Web Crypto profile) rather than a new crypto engine;
digest evaluation may be async, but no stream, filesystem, database,
compression, network or implicit migration is introduced. Manifest trust
is separate from payload integrity: an authenticated transfer binds
the expected source/manifest to authorized intent; a user-upload import
can treat the whole bundle as untrusted under its own import policy.
Neither infers authenticity from self-supplied checksums. The receiver
checks fresh authorization, target mapping and deletion/retention
semantics at its actual transaction. Unknown commit must reconcile original import
identity. Do not call a verified-bundle result "import succeeded".
If streaming is necessary, define a separate stage/verify/commit ownership
contract with cancellation, bounded bytes, cleanup debt and immutable
source custody; use established archive/stream tools behind adapter. Do
not import arbitrary archive entries into a workspace. Native path, symlink,
traversal, decompression and quota controls belong to that later qualified profile.

### First consumers and acceptance

Two small exact digest oracles precede any implementation: empty byte
array yields SHA-256
`e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`;
UTF-8 bytes `61 62 63` (including a view selecting only those bytes
from a larger buffer) yield
`ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`.
Independent fixture declares lengths 0 and 3, matching logical IDs
and digest strings, then flips one actual byte without editing the
descriptor. Verify must refuse, not recompute a replacement manifest.
These values check byte mechanics; they do not authorize an import.

A disposable Project export fixture and independently authored review-evidence
bundle fixture, both with distinct domain schemas and the same mechanical
envelope. They keep their own mappings and authoritative import use cases.
Reject altered payload bytes, duplicate IDs, unsupported envelope or
algorithm, invalid schema reference, truncated and excess bytes,
extra/missing payload, oversized manifests,
wrong digest and input mutation during asynchronous digest. Include empty
bytes, sliced views, reordered descriptors, shared/detached input and
exact/one-over limits. Returned bytes must not alias original input;
mutation of a returned owned copy invalidates its evidence.
Receiver-specific cross-tenant, revoked grant, erased-data resurrection
and lost-ACK tests belong to actual product adoption, not a fabricated
database inside B1 fixtures. Qualify roundtrip, independent consumer,
exact installed artifact and memory envelope. A separate native streaming profile
needs real cleanup/abort/path escape cases.

**Stop rule:** if existing standard package/manifest formats and owner
adapters are sufficient, do not publish a competing envelope. Do not freeze
B until offline/transfer owner agreement; B and A have no required edge.

## C. Rollout Selection — stable assignment, not rollout control

### Problem and ownership

Platform owns desired/accepted/observed installation state and rollback.
Product feature owner owns eligibility, current authorization, policy
revision and candidate versions. LMU owns qualified replacement mechanics.
A library can only compute or obtain a reproducible assignment decision
for an explicitly eligible target, not activate a module or enforce access.

Start by qualifying an existing
[OpenFeature evaluation context](https://openfeature.dev/specification/sections/evaluation-context/)
and real provider against product needs. It offers a standard targeting
interface; it does not promise a common cross-provider bucketing algorithm,
assignment persistence, policy freshness or safe rollout. No mandatory
feature-flag server. If that suffices, reuse its adapter directly.
Only if both consumers need a matching missing deterministic operation
select C1.

### Conditional C1 profile

Inputs: policy schemaVersion 1, opaque policy revision, stable cohort
namespace and scope, opaque non-PII target key, finite stable candidate
IDs, explicit allowed/eligible set and integer allocation weights. Reject
missing/duplicate IDs, unsupported schema version, sum/weight range and
maximum counts before selection. Policy revision is an opaque evidence
coordinate, not an algorithm version or ordered value. Candidate profile:
fixed stable ordinal candidate order, integer basis points totaling 10,000,
explicit hold when the chosen candidate is ineligible, bounded keys and
finite candidate count. Select and record one
versioned bucketing algorithm after independent golden vectors; the
candidate v1 (only if a standard provider is insufficient) hashes bytes of
ASCII "agent-teams.rollout-selection/v1" followed by a zero byte, then
scope, cohort namespace and target key as a fixed sequence of UTF-8 fields,
each prefixed with its four-byte unsigned big-endian byte length. Reject
invalid Unicode, empty and oversized fields before hashing. Read the first
eight SHA-256 bytes as unsigned big-endian u and compute
`floor(u * 10000 / 2^64)` using exact integer arithmetic. No policy revision
or changing weights in that seed. In ordinal candidate-ID order choose the
first cumulative threshold strictly greater than the bucket (0..9999).
Zero-weight candidates are never selected. If that candidate is currently
ineligible, return hold; do not redistribute, silently fall back or grant
access. Reject unknown eligibility IDs, duplicate IDs or weights not
integer in 0..10000 or not totaling 10,000. Initial candidate limits:
32 candidates, 256 UTF-8 bytes per ID/namespace/scope/key. Snapshot policy
and eligibility inputs before any asynchronous digest; never mix revisions.
Reuse standard crypto, not a custom hash; qualify the precise encoding,
integer conversion and independently authored vectors before freezing.
Cohort namespace remains stable across compatible rollout; reweighting or
candidate changes can move targets. Do not use this public hash as a security
control or assume an adversarially chosen key is randomly assigned. Do not claim sticky assignment across policy changes: products
persist previous assignment if they need it and explicitly govern migration.
Do not use tenant identifiers as proof of eligibility or put raw sensitive
target IDs into logs/metrics. Security revocation is evaluated at owner and
receiver regardless of selected cohort.

Proposed C1 operation: selectRollout(policy, target) is async for the
selected digest API. Do not build a provider abstraction and custom hash
together: if OpenFeature satisfies the investigation, no C1 package.
One fixed algorithm version, no algorithm registry/callback or persistent
assignment store. Validate, capture, hash, then select. Result includes selected
candidate or hold/refusal, policy revision and algorithm revision for
valid decisions, and bounded reason. No selected result on invalid input.
The caller owns a configured fallback (if needed); hold is not a library
fallback or authorization. Owner records assignment if needed;
no store, global mutable context, controller, side-effect or new updater.
Static ordinary selection and release can use config with no C. A product
may map candidate to behavior reference A or evaluation result in its
own composition; no runtime dependency on A, Task Verification or LMU.

### Qualification

Candidate v1 illustrative vectors (standard SHA-256; independently
recompute from the framed bytes in qualification, not from the production
bucketing function):

| Scope / namespace / key | First eight digest bytes (hex) | Bucket |
| --- | --- | ---: |
| project-fixture / preview / target-1 | b9f3058ba3a769d3 | 7263 |
| project-fixture / preview / target-2 | 1abb6b8070f3b8db | 1044 |
| project-fixture / preview / target-3 | b4a6c7dad2abb318 | 7056 |
| project-fixture / preview / boundary-872 | 00035dc41c5e6e07 | 0 |
| project-fixture / preview / boundary-13574 | 7ffaab55b773afa4 | 4999 |
| project-fixture / preview / boundary-48462 | 8001f6ae7d313c2d | 5000 |
| project-fixture / preview / boundary-4605 | fffb6b66738aa4d3 | 9999 |

For ordinal candidates baseline (5000) and candidate (5000), buckets
0 and 4999 select baseline; 5000 and 9999 select candidate when
eligible. Target-1 selects candidate, target-2 baseline. Removing
candidate from target-1 eligibility yields hold, not baseline.
With baseline weight 0 and candidate weight 10000, bucket 0 selects
candidate. A different policy revision alone must not change the bucket.
Reordering input candidates must not change any selection. These are design vectors for
the conditional algorithm, not a frozen API or completed runtime test.

Fixture one: installation owner expands a staged feature to a subset and
keeps unsupported old clients out. Fixture two: separate product selects
review strategy for a cohort. Fixed external vectors, weights 0/10,000,
bucket boundaries 0/9999 and exact thresholds, same target/policy
re-evaluation, candidate reorder, invalid weights,
unknown/duplicate eligibility IDs, empty eligibility, digest failure,
changed policy and intentional reassignment. Mutating inputs during
digest must not mix policy revisions. An opaque revision does not prove
freshness: stale policy, previous assignment persistence, revocation
and failed evaluation are owner-level tests. Do not add a freshness
store to pass them. Actual LMU activation remains separate.

**Stop rule:** if maintained provider and owner policy already supply exact
selection/receipt semantics, no C package.

## D. Workload Identity — one verified protocol adapter

### Problem and ownership

Human AccountId and authentication/session control remain Identity/Keycloak
owners. Runtime Security, Provider Access, Platform and receivers own
technical actors, resource authorization, grants and revocation. Do not
give an LLM a human account or create a token ledger, issuer or policy
engine. Credential verification authenticates bounded evidence; only the
receiver decides current permitted action.

Select D only for actual matching issuer and receiver profiles. Compare
existing JOSE adapter in Identity as code/behavior reference, not account
semantics. Follow [JWT BCP RFC 8725](https://www.rfc-editor.org/rfc/rfc8725.html),
and examine [RFC 8693 token exchange](https://www.rfc-editor.org/rfc/rfc8693.html)
or [SPIFFE Workload API](https://spiffe.io/docs/latest/spiffe-specs/spiffe_workload_api/)
only for actual supported topology. Do not conflate token exchange, credential
issuance, validation and delegated authorization.

### Conditional D1 profile

One compact signed JWS/JWT workload profile using maintained JOSE
and issuer-bound public verification keys. No issuer, exchange, unsigned
tokens, JWE, shared-secret algorithms, remote discovery or refresh
service. Select one asymmetric algorithm and exact purpose/claim
semantics from the actual issuer; no invented claims. If proof-of-possession
or stronger delegation is needed, D1 does not satisfy that profile.
Do not migrate Identity's human-authentication path. Select one
receiver-supplied issuer, audience/purpose profile, allowed asymmetric
algorithm and issuer-bound public keyset. The actual issuer contract
defines subject and any required claims. No generic multi-profile
configuration framework. The receiver supplies trusted verification time; never accept a
timestamp from the request as authority. Candidate trusted time argument:
non-negative safe integer epoch seconds; choose and document the bounded
time range and selected issuer's NumericDate semantics at profile freeze.
Reject invalid units/ranges, rather than attempting to infer seconds from
milliseconds. Bound token size, claim shape, clock skew, maximum token
age/lifetime and key freshness for the selected profile; explicitly require exp and the issuer's required time
claims, including iat when age is enforced. Treat all header
and claim inputs as untrusted; never fetch a URL from token header or
untrusted claims. Never select an issuer, accepted algorithm or key source from attacker
input. An untrusted kid may only identify one allowed key in the already
trusted issuer-bound keyset; ambiguous/unknown IDs refuse. D1 trust inputs are trusted receiver
configuration, not request-controlled JSON: exact issuer, expected
audience and purpose, one allowed algorithm, accepted keyset revision/
validity horizon and bounded time policy. The receiver selects this
profile before verifying a token. No token-selected profile or generic
multi-issuer router. Exact claim mapping and required claims depend
on the chosen issuer profile; reject human-session tokens at workload boundary (separate
audience/type and appropriate mutually exclusive validation rules). Do not
invent a universal actor/delegation claim. If subject and actor differ,
select an explicit supported protocol and validate its provenance; absence
of proof cannot be relabeled as delegated authority. No raw tokens, key
material, PII or secret-bearing values in diagnostics or receipts.

Proposed public operation: verifyWorkloadCredential(token, trustPolicy,
trustedVerificationTime) -> Promise of verified scoped identity evidence,
refusal (bad credential) or unavailable (trusted key/policy unavailable
or expired). A static immutable trust policy can be constructed once at
the receiver; add a verifier factory only if one-time trusted validation/
key import is a measured useful seam. Invalid deployment configuration
fails startup or yields unavailable, never an allow decision. Preserve
the JOSE library's verified parsing semantics; qualify duplicate JSON
members, ambiguous key IDs and token format limits at the selected issuer/
receiver boundary rather than writing a second JWT parser. Fix the
selected SDK's interpretation of duplicate fields with explicit
vectors; if it cannot meet the chosen profile's ambiguity policy,
reuse a suitable maintained decoder or reject the profile. Do not
validate one parse and trust claims from a different parse.
Token crypto, trust/key source and time are explicit; key cache only if
actual owner provides lifecycle and freshness.
Static trusted key set is sufficient for initial bounded verifier; bind
a single verified immutable issuer/keyset revision for the verification
attempt. Select accepted JOSE algorithms and key types from trusted policy,
reject unsupported critical headers and attacker-selected key material.
Rotation is owner-controlled replacement; verify new-key acceptance,
retired-key rejection according to explicit overlap policy and uncertain
availability. A verified observation cannot extend old grants: receiver
rechecks current authority at actual effect admission. Never accept a stale
key merely to keep service available; define exact freshness and overlap
with issuer owner. Distinguish valid credential proof from receiver authorization. Return only
the verified minimal subject/issuer/audience binding, verifiedAt and
exclusive usableUntil (in the selected trusted time unit), plus
profile/keyset identity. usableUntil must be no later than the
earliest token expiry, max-age limit and trusted key/policy horizon
that applies. Clock skew at signature/claim verification cannot extend
a receiver's permitted effect horizon. If no positive usable interval
remains, do not return usable evidence. A delayed async verification
is an observation at the supplied trusted time, not proof at settlement:
the receiver compares fresh time and current trust/authority before
effect admission, including exact expiry boundary and keyset changes.
No public refresh/revalidation framework is required.
No full claims object,
raw token or authorization verdict. A JWT with ambiguous multiple audiences
or a different purpose must not match a more permissive generic profile.
If a token is replayable until expiry, state that; do not claim replay
prevention or immediate revocation.
Proof-of-possession, transport binding, workload federation, token exchange
and SPIFFE require separate profiles and E2E. Keep local standalone
execution independent of D and central Identity.

### Qualification

Use one real selected test issuer or standard signed fixtures for the crypto
contract, and two independently wired actual receiver fixtures with current
authorization checks for the selected integration. A model-only JWT stub
does not qualify the real adapter. Test valid credential, wrong issuer,
audience, token kind, algorithm, subject, tampered signature, expired/not-yet
valid token, missing required claim, untrusted key ID and token with
attacker-chosen key URL. Test key rotation and unavailable evidence with real crypto and the
selected immutable trust snapshots. At the exclusive usableUntil
boundary or after async delay, receiver fixture must refuse the effect
using its fresh time; changed trust/authority also requires current
owner evaluation. Unsupported delegated actor evidence must refuse.
Expired/malformed/tampered credentials are refused; unavailable or
invalid trusted policy/keyset must not be reported as verified.
Resolve trust availability before credential classification:
an absent/expired/invalid trusted keyset is unavailable; an unknown
or ambiguous kid in a valid current keyset is refused. Do not turn a
failed signature into a request to discover or fetch another key.
Keyset rotation is supplied by the receiver owner, not D. Do
not implement a fake authorization engine or remote key service to
qualify the verifier. Assert no raw token in returned error/log/evidence. Bound input
size and verification time/capacity at the actual receiver; no network
discovery in D1. A credential cannot authorize its own grant. If only
one issuer/receiver needs special rules or existing JOSE adapter suffices,
retain owner-local adapter. Real native federation or revocation beyond
D1 is not proven by static vectors.

**Stop rule:** if there are no matching issuer/receiver semantics or a
maintained protocol adapter suffices, do not create a package. No public
credential-verification API until the selected threat profile is reviewed.

## Shared qualification rules

Use the [consumer guide](consumer-usage.md) for illustrative signatures,
usage and failure handling. Do not publish a shared error or Result
framework: each selected feature owns its small tagged outcome types.
Expected invalid inputs, unsupported versions, holds and unavailable
trust evidence are explicit outcomes; unexpected implementation faults
cannot be converted into a successful result. Redact diagnostic detail
before it leaves the owning feature. A trust failure must never fall back
to an unverified success. No extra error hierarchy or mandatory tracing
SDK is needed.

Every positive test states independent expected output. Each material invariant
has a deliberately rejecting control and precise evidence; do not generate
both the implementation and its oracle from the same code. Test API/behavior,
not only implementation mapping. Keep public data and durable formats versioned
at real boundaries; incompatible change needs explicit error/migration note
and actual old/new contract tests when promised. Keep independent installed
dependency graphs and optional runtime proof separate. No shared package
is allowed to silently become a product's authority.

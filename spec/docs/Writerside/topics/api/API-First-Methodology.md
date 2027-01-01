# API-First Methodology

Opala Consultoria uses a **contract-first** workflow so frontend (`web/`), mobile (`mobile/`), and backend (`api/`) development can move in parallel without integration surprises.

## Why Contract-First Matters

1. **Parallel execution**: once `spec/architecture/api-contract.md` and `openapi.yaml` are approved, `backend-dev`, `frontend-dev`, and `mobile-dev` work simultaneously against the same payload shapes.
2. **Explicit LGPD boundaries**: response DTOs are agreed up front as strict allowlists, preventing accidental exposure of internal columns or personal data.
3. **Automated contract verification**: `api/tests/contract/` validates real responses against the agreed contract before merge.

## Standard Workflow

1. **Align with User Story (`US-XX`)**: during Refinement (DoR), identify required endpoints, auth rules, status codes, and error cases.
2. **Document the contract**: update `spec/architecture/api-contract.md` and `spec/docs/Writerside/api/openapi.yaml` before writing feature code.
3. **Architect review**: verify naming, envelopes (`{ data }` / `{ error }`), validation rules, and pagination.
4. **Implement in parallel**:
   - Backend scaffolds via `make new-api NAME=<resource>` and implements Clean Architecture layers (`route -> controller -> service -> repository` + `strategies` + `mapper`).
   - Frontend/Mobile types match the agreed DTOs and handle `loading`, `empty`, `error`, and `success` states.
5. **Verify & sync**: run contract and integration tests; if implementation uncovers a necessary change, update the contract in the **same PR** (code overrides stale specs, and discrepancies are never left undocumented).

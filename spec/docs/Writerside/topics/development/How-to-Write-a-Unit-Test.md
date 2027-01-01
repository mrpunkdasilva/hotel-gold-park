# How to Write a Unit & Component Test

Practical examples for writing fast, reliable tests following Opala Consultoria's testing pyramid (Vitest, React Testing Library, and `axe-core`).

## 1. Core Rules (AAA Pattern)

Structure every test using **Arrange, Act, Assert**:
- **Arrange**: prepare inputs, mocks, or rendered components.
- **Act**: call the function, hook, or user interaction (`userEvent`).
- **Assert**: verify observable behavior (return values, DOM roles/text, DTO fields, accessibility) rather than internal implementation details.

## 2. API Unit Test Example (Mapper Allowlist / Strategy)

Place under `api/tests/unit/<resource>.mapper.test.ts` (or `web/tests/unit/`):

```typescript
import { describe, it, expect } from "vitest";
import { mapBookingToResponseDto } from "../../src/infra/mappers/booking.mapper";

describe("mapBookingToResponseDto", () => {
  it("projects only allowed fields and strips internal or sensitive fields", () => {
    const dbRow = {
      id: "bk_01",
      customerName: "Ana Silva",
      scheduledAt: "2026-05-10T14:00:00.000Z",
      internalNotes: "private note",
      passwordHash: "secret-hash",
    };

    const dto = mapBookingToResponseDto(dbRow);

    expect(dto).toEqual({
      id: "bk_01",
      customerName: "Ana Silva",
      scheduledAt: "2026-05-10T14:00:00.000Z",
    });
    expect("internalNotes" in dto).toBe(false);
    expect("passwordHash" in dto).toBe(false);
  });
});
```

## 3. Web Component & Accessibility Test Example

Place under `web/tests/a11y/<view>.test.tsx` or `web/tests/component/<view>.test.tsx`:

```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { AmetistaProvider } from "@opalacorp/ametista";
import { BookingEmptyView } from "../../src/app/(protected)/bookings/views/booking-empty/booking-empty.view";

describe("BookingEmptyView", () => {
  it("renders accessible heading and CTA with zero axe violations", async () => {
    const { container } = render(
      <AmetistaProvider>
        <BookingEmptyView onCreateClick={() => {}} />
      </AmetistaProvider>
    );

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("button")).toBeInTheDocument();

    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
```

## 4. What Not to Do

- Do not mock `@opalacorp/ametista` components away in component/a11y tests; verify real rendered semantics.
- Do not use real client PII or production tokens in test fixtures.
- Do not disable failing assertions (`it.skip`, `|| true`) to force a green build.

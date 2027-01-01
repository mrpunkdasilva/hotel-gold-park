# Mobile — Local Rules

- **Framework**: [e.g., Flutter / React Native / Expo — to confirm]
- **Navigation & State**: [to confirm from manifest]
- **Commands**: `[flutter analyze / flutter test OR npm run lint / typecheck / test — to confirm]`

## Mandatory Pre-Flight

- Inspect `pubspec.yaml` (Flutter) or `package.json` (React Native / Expo) before adding packages or writing code.
- Never import web-only `@opalacorp/ametista` DOM components into native mobile code.

## Engineering Conventions

- Handle `loading`, `empty`, `error`, `retry`, **offline / poor network**, session expiry, and denied OS permissions explicitly.
- Respect `SafeArea`, keyboard insets, dynamic font scaling, and minimum touch targets (44x44pt / 48x48dp).
- Store tokens exclusively in secure platform storage (Keychain/Keystore); never embed private secrets or admin keys in the app bundle.
- Consume backend endpoints strictly per `../spec/architecture/`.
- Maintain unit and widget/component tests for critical user flows.

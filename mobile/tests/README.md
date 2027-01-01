# Mobile Test Structure

Match the test runner to the project's real manifest in `mobile/`:

## Flutter (`pubspec.yaml`)
- `test/unit/` — pure business logic, ViewModels/controllers, mappers, formatters.
- `test/widget/` — widget tests covering loading, empty, error, offline, and accessibility labels.
- `integration_test/` — end-to-end flows on emulator/device.
- Run: `flutter analyze && flutter test`

## React Native / Expo (`package.json`)
- `tests/unit/` — hooks, utils, API mappers, validators.
- `tests/component/` — `@testing-library/react-native` screens & state matrices.
- `tests/integration/` — API contract & auth/storage flows.
- Run: `npm test` (plus `npm run lint` and `npm run typecheck`)

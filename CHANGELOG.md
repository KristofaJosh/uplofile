## [4.0.2](https://github.com/KristofaJosh/uplofile/compare/v4.0.1...v4.0.2) (2026-12-02)

## [4.0.1](https://github.com/KristofaJosh/uplofile/compare/v4.0.0...v4.0.1) (2026-11-08)


### Bug Fixes

* **deps:** bump @radix-ui/react-slot from 1.2.4 to 1.5.0 in /packages/uplofile in the library-minor-patch group across 1 directory ([#72](https://github.com/KristofaJosh/uplofile/issues/72)) ([576b0a3](https://github.com/KristofaJosh/uplofile/commit/576b0a3f90cfda27408f203c4694999cd9de8d6c))

# [4.0.0](https://github.com/KristofaJosh/uplofile/compare/v3.2.3...v4.0.0) (2026-11-07)


* feat(native)!: require pickFiles and drop the @react-native-documents/picker fallback ([#62](https://github.com/KristofaJosh/uplofile/issues/62)) ([5c9f5fd](https://github.com/KristofaJosh/uplofile/commit/5c9f5fd3fcc031fc8b5eb8d262794c85d915fe3a)), closes [#63](https://github.com/KristofaJosh/uplofile/issues/63)


### BREAKING CHANGES

* uplofile/native Root requires a pickFiles prop. To keep v3's behavior, install @react-native-documents/picker and pass pickFiles={adapterReactNativeDocumentsPicker(pick)}. Replace DocumentPickerResponse imports from uplofile/native with NativeFile, or import it from the picker package. Code that read picker-only fields (nativeType, isVirtual, hasRequestedType) through an un-parameterized useUplofile(), render prop, UploadFileItem or ref must now pass the picker type, e.g. useUplofile<any, DocumentPickerResponse>(). Remove suppressDeprecationWarnings. pickFiles rejections now reach onPickError or console.warn.

## [3.2.3](https://github.com/KristofaJosh/uplofile/compare/v3.2.2...v3.2.3) (2026-11-07)


### Bug Fixes

* **native:** map accept MIME types to iOS UTIs for @react-native-documents/picker ([#65](https://github.com/KristofaJosh/uplofile/issues/65)) ([1b582de](https://github.com/KristofaJosh/uplofile/commit/1b582de9fe3269282a79d3c21bef68370b08c0ec))

## [3.2.2](https://github.com/KristofaJosh/uplofile/compare/v3.2.1...v3.2.2) (2026-11-07)


### Performance Improvements

* leaf-level re-render isolation for progress ticks via pub-sub store ([#56](https://github.com/KristofaJosh/uplofile/issues/56)) ([c061010](https://github.com/KristofaJosh/uplofile/commit/c061010827a3da91317697b58bccf880c7ddd73c)), closes [#32](https://github.com/KristofaJosh/uplofile/issues/32) [#45](https://github.com/KristofaJosh/uplofile/issues/45) [#45](https://github.com/KristofaJosh/uplofile/issues/45) [#46](https://github.com/KristofaJosh/uplofile/issues/46)

## [3.2.1](https://github.com/KristofaJosh/uplofile/compare/v3.2.0...v3.2.1) (2026-08-16)

# [3.2.0](https://github.com/KristofaJosh/uplofile/compare/v3.1.3...v3.2.0) (2026-08-16)


### Features

* make native document picking consumer-injectable via pickFiles ([#46](https://github.com/KristofaJosh/uplofile/issues/46)) ([57fe3b5](https://github.com/KristofaJosh/uplofile/commit/57fe3b5e4dee2c3f115a555ca331697e80ca72b1)), closes [#40](https://github.com/KristofaJosh/uplofile/issues/40)

## [3.1.3](https://github.com/KristofaJosh/uplofile/compare/v3.1.2...v3.1.3) (2026-08-15)


### Bug Fixes

* preserve and surface removal-failure errors in item state ([#43](https://github.com/KristofaJosh/uplofile/issues/43)) ([a149911](https://github.com/KristofaJosh/uplofile/commit/a149911481b65e1e305fa50ee1be40c6563a33c4)), closes [#31](https://github.com/KristofaJosh/uplofile/issues/31)

## [3.1.2](https://github.com/KristofaJosh/uplofile/compare/v3.1.1...v3.1.2) (2026-07-31)


### Bug Fixes

* use canonical git+https repository url ([#42](https://github.com/KristofaJosh/uplofile/issues/42)) ([c75f601](https://github.com/KristofaJosh/uplofile/commit/c75f6014a762f2f622a253807f35b125fdce2ffb))

## [3.1.1](https://github.com/KristofaJosh/uplofile/compare/v3.1.0...v3.1.1) (2026-07-31)


### Bug Fixes

* publish README updates automatically via docs(readme) release rule ([8968442](https://github.com/KristofaJosh/uplofile/commit/896844299010cc18e4a752a7fd4dfc2c17b1fc67)), closes [#39](https://github.com/KristofaJosh/uplofile/issues/39)

# [3.1.0](https://github.com/KristofaJosh/uplofile/compare/v3.0.1...v3.1.0) (2026-07-31)


### Features

* **skills:** add GitHub issue drafting skill ([#33](https://github.com/KristofaJosh/uplofile/issues/33)) ([edfb5ef](https://github.com/KristofaJosh/uplofile/commit/edfb5ef4432026339a213a0219da621f44a43b34))

## [3.0.1](https://github.com/KristofaJosh/uplofile/compare/v3.0.0...v3.0.1) (2026-07-01)


### Bug Fixes

* remove legacy react-native field to resolve Metro export warning ([#26](https://github.com/KristofaJosh/uplofile/issues/26)) ([74a2b39](https://github.com/KristofaJosh/uplofile/commit/74a2b39a76b65a45acd9909c270e2e64b98e5d37))

# [3.0.0](https://github.com/KristofaJosh/uplofile/compare/v2.3.2...v3.0.0) (2026-05-15)


### Features

* add React Native support via uplofile/native entry point ([#17](https://github.com/KristofaJosh/uplofile/issues/17)) ([6f4da35](https://github.com/KristofaJosh/uplofile/commit/6f4da35cf27fa9688db1a75970663a08ca768657))


### BREAKING CHANGES

* cleanup and improvements

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Breaking

- **uplofile**: `acceptsFile` now follows standard HTML `accept` extension syntax more closely. Extension tokens must be dot-prefixed (for example, `.pdf`, `.mp4`, `.tar.gz`); no-dot extension tokens such as `pdf` or `mp4` are treated as invalid and ignored. If all `accept` tokens are invalid, files are allowed to match browser-permissive behavior.

### Added

- **uplofile**: New `uplofile/native` entry point for React Native. Import from `uplofile/native` to get `Root`, `Trigger`, and `Preview` components that use `@react-native-documents/picker` instead of DOM file input. (#new-feature)
- **uplofile**: Extract platform-agnostic `useUplofileState` hook from the web `Root` component. This hook powers both web and RN entry points with zero code duplication.
- **uplofile**: Add `getFileName`, `createPreviewUrl`, and `revokePreviewUrl` adapter parameters to `useUplofileState` for platform-agnostic file source handling.
- **uplofile**: Add an optional `pickFiles` prop to native `Root` so consumers can inject their own document/image picker instead of the hardcoded `@react-native-documents/picker` call, with `Root`'s `TFileSource` generic inferred from it end-to-end. Ships four named exports from `uplofile/native` — `adapterReactNativeDocumentsPicker`, `adapterExpoDocumentPicker`, `adapterExpoImagePicker`, `adapterReactNativeImagePicker` — each wrapping a caller-supplied picker function without importing the picker package itself. (#40)

### Deprecated

- **uplofile**: Omitting `pickFiles` on native `Root` now logs a one-time deprecation warning per `Root` instance (silence with `suppressDeprecationWarnings`). **This release is a minor** — the implicit `@react-native-documents/picker` fallback keeps working exactly as before. The fallback and the `@react-native-documents/picker` peer dependency will be removed in the next major version (follow-up issue to be filed). (#40)

### Changed

- **uplofile**: Restructure `src/` into `shared/`, `web/`, and `native/` directories. Web component imports remain unchanged via the default `uplofile` entry point.
- **uplofile**: `UploadFileItem.file` and `RootProps.upload` now accept a generic `TFileSource` parameter (defaults to `File` for backward compatibility).
- **uplofile**: `ImageUploaderContextValue.fileInputProps` and `getDropzoneProps` are now marked optional/deprecated — they are web-only and not present in the RN context.

## [2.3.2] - 2026-05-13

### Changed

- **uplofile**: Fix stale `items` closures in `selectFiles`, `remove`, and `retry` by using an `itemsRef` always kept in sync via `useLayoutEffect`, so concurrent drops/removes never read old state.
- **uplofile**: Fix object URL (`blob:`) memory leak — track all created blob URLs in a `Set<string>` ref and revoke them when uploads finish, items are removed, or the root unmounts (previously only the initial mount snapshot was cleaned).
- **uplofile**: Fix optimistic remove rollback — restore only the removed item instead of replacing the entire state snapshot, preventing overwrites of items added concurrently during deletion.
- **uplofile**: Memoize provider value (`ctx`) and all stable callbacks (`openFileDialog`, `getDropzoneProps`, `fileInputProps`) so consumers only re-render when their specific dependencies change.
- **uplofile**: Remove unsafe `(result as any).preview` fallback — use typed `result.previewUrl ?? result.url` instead.
- **uplofile**: Remove unnecessary `(next as any)(prev)` cast in `emitChange` — TypeScript narrowing works directly.
- **uplofile**: Extract default `Preview` into 8 focused subcomponents (`ErrorBadge`, `VideoPreview`, `ImagePreview`, `FilePlaceholder`, `MediaContent`, `UploadingOverlay`, `ActionButtons`, `PreviewItem`) for maintainability.
- **uplofile**: Remove Tailwind utility classes from default `Preview` in favor of `uplofile-*` BEM classes and the `className` prop, aligning with the library's unstyled philosophy.
- **uplofile**: Add `aria-label`, `role="progressbar"`, and `aria-busy` semantics to `Preview` action buttons and status overlays for improved accessibility.
- **uplofile**: Compute derived upload summary in `Trigger` via `useMemo` to avoid repeated array scans on every render.

### Added

- **uplofile**: Export `acceptsFile` utility for reuse by consumers.

## [2.2.6] - 2026-02-14

### Added

- **uplofile**: Expose `data-dragging` on `Dropzone` for styling drag state.
- **uplofile**: Enhance `beforeUpload` hook to accept previous items and remaining count.

## [2.2.2] - 2026-02-09

### Added

- **uplofile**: Support async initialization of `initial` prop with `MaybePromise` type.
- **uplofile**: Add support for `previewUrl` and `meta` in `UploadResult` for enhanced file handling.
- **uplofile**: Export `BeforeUploadResult` type for improved type safety in hooks and components.
- **uplofile**: Add `onLoadingChange` callback prop and imperative ref support to track `isLoading` state changes.
- **docs**: Add examples for waiting on initial files using `isLoading` and subscribing via `ref.onLoadingChange` under Examples → Loading State.

## [2.1.0] - 2026-02-08

### Added

- **uplofile**: Add `beforeUpload` hook for custom file validation and enrichment (#7).

### Changed

- **docs**: Update import examples in README for improved clarity.

## [2.0.0] - 2026-02-08

### Added

- **uplofile**: Major feature "outcontext" (#6) allowing usage outside of context providers.

### Changed

- Major release with updated internal architecture.

## [1.1.1] - 2026-01-30

### Fixed

- **build**: Update `.npmignore` to ensure clean package distribution.

## [1.1.0] - 2026-01-30

### Added

- **uplofile**: Expose `setItems` function (#5) to allow manual state management of uploaded items.

## [1.0.1] - 2026-01-11

### Changed

- **docs**: Remove beta status from documentation and README.
- **build**: Optimize package bundling by deduping `react` and `react-dom` in Vite config (#3).

## [1.0.0] - 2024-12-15

### Added

- Full production release.
- **docs**: Integration with Vercel adapter and analytics.
- **docs**: Comprehensive file upload examples and playground.
- **ci**: GitHub Actions workflow for automated releases.
- **docs**: Mobile navigation for documentation.

### Changed

- **docs**: Replaced Astro with React for documentation site for better component reuse.
- **docs**: Significant improvements to README and API documentation.
- **build**: Extracted postbuild scripts for better maintenance.

## [1.0.0-beta.1] - 2024-12-15

### Added

- Initial beta release.
- **uplofile**: Core `uplofile` component implementation.
- **docs**: Basic documentation and installation instructions.

## [0.1.0] - 2024-08-10

### Added

- Initial setup and project structure.
- Basic file upload functionality.

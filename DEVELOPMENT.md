# Development Setup

This guide will help you set up the development environment for react-native-graph-sql-adapter.

## Prerequisites

- Node.js 16.x or later
- Yarn 1.22.x or later
- React Native CLI or Expo CLI
- iOS Simulator (for iOS development)
- Android Studio and Android SDK (for Android development)

## Quick Start

1. **Clone and Install Dependencies**
   ```bash
   git clone <repository-url>
   cd react-native-graph-sql-adapter
   yarn install
   ```

2. **Build the Library**
   ```bash
   yarn build
   ```

3. **Run Tests**
   ```bash
   yarn test
   ```

4. **Set up Example App**
   ```bash
   yarn example:install
   yarn example
   ```

## Development Workflow

### Building

- `yarn build` - Build the library once
- `yarn build:watch` - Build in watch mode (rebuilds on changes)

### Testing

- `yarn test` - Run tests once
- `yarn test:watch` - Run tests in watch mode
- `yarn test:coverage` - Run tests with coverage report

### Code Quality

- `yarn lint` - Check for linting errors
- `yarn lint:fix` - Fix auto-fixable linting errors
- `yarn typecheck` - Run TypeScript type checking

### Example App

The `example/` directory contains a demo Expo app that showcases the library features.

1. Install example dependencies:
   ```bash
   yarn example:install
   ```

2. Start the example app:
   ```bash
   yarn example
   ```

3. Use Expo CLI to run on iOS/Android:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app for physical device

## VS Code Setup

The project includes VS Code configuration with useful tasks:

- **Ctrl+Shift+P** → "Tasks: Run Task" to see available tasks
- **Ctrl+Shift+B** → Quick build
- **Ctrl+Shift+T** → Quick test

### Recommended Extensions

- TypeScript and JavaScript Language Features
- ESLint
- Jest
- React Native Tools
- Expo Tools

## Project Structure

```
├── src/                    # Source code
│   ├── types.ts           # TypeScript type definitions
│   ├── graphAdapter.ts    # Core graph processing logic
│   ├── htmlTemplate.ts    # WebView HTML template
│   ├── GraphVisualizer.tsx # Main React component
│   ├── index.ts          # Public API exports
│   └── __tests__/        # Test files
├── example/              # Demo Expo app
├── lib/                  # Built output (auto-generated)
├── .vscode/             # VS Code configuration
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── rollup.config.js     # Build configuration
├── jest.setup.js        # Test setup
└── README.md           # Main documentation
```

## Testing Strategy

### Unit Tests
- **graphAdapter.test.ts** - Tests core graph building logic
- **htmlTemplate.test.ts** - Tests HTML template generation
- **GraphVisualizer.test.tsx** - Tests React component behavior

### Test Data
Tests use realistic e-commerce data structures to validate:
- Node creation from various data sources
- Edge relationships and mapping
- Validation and error handling
- Component rendering and props

### Mocking
- `react-native-webview` is mocked for testing
- Console methods are mocked to test error handling

## Contributing Guidelines

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Write tests for new functionality
   - Update documentation as needed
   - Follow existing code style

4. **Run quality checks**
   ```bash
   yarn lint
   yarn typecheck
   yarn test
   ```

5. **Build and verify**
   ```bash
   yarn build
   ```

6. **Test with example app**
   ```bash
   yarn example:install
   yarn example
   ```

7. **Commit and push**
   ```bash
   git add .
   git commit -m "Add amazing feature"
   git push origin feature/amazing-feature
   ```

8. **Create a Pull Request**

## Release Process

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Run full test suite: `yarn test:coverage`
4. Build: `yarn build`
5. Tag release: `git tag v1.x.x`
6. Push: `git push --tags`
7. Publish: `yarn publish` (when ready)

## Troubleshooting

### Common Issues

**Build fails with TypeScript errors:**
```bash
yarn typecheck  # Check for type errors
```

**Tests fail:**
```bash
yarn test --verbose  # Get detailed test output
```

**Example app won't start:**
```bash
cd example
yarn install
expo doctor  # Check Expo setup
```

**WebView not displaying:**
- Check that `react-native-webview` is properly installed
- Verify network connectivity for vis-network CDN
- Check console for JavaScript errors

### Performance Tips

- Use `yarn build:watch` during development
- Use `yarn test:watch` for test-driven development
- The example app hot-reloads when you change library code (after build)

## API Documentation

See the main [README.md](../README.md) for comprehensive API documentation and usage examples.

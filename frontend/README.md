# Frontend

Angular 21 application with modern, lightweight patterns and Tailwind CSS styling.

## Tech Stack

- **Angular 21** with standalone components
- **Tailwind CSS** for utility-first styling
- **Lucide Angular** for consistent iconography
- **Angular Material CDK** for component logic
- **angular/localize** for internationalization
- **Vanilla Angular** state management with Signals
- **ESLint** for code quality

## Development Standards

### Component Architecture
- Standalone components exclusively
- Shared UI components in `src/app/shared/ui/`
- Feature-based organization in `src/app/features/`

### Available UI Components
- **Text-Input**: Standardized styling and error handling
- **Text-Area**: Auto-resizing with character count
- **Buttons**: Primary, secondary, ghost, and danger variants

### State Management
- Signals for reactive state management
- BehaviorSubjects for RxJS compatibility
- No external state libraries (vanilla Angular approach)

### Naming Conventions
- Files: `feature-name.component.ts`, `data-access.service.ts`
- Variables: camelCase for variables/functions, PascalCase for classes

## Development server

To start a local development server, run:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code Scaffolding

Generate new components with Angular CLI:

```bash
ng generate component feature-name/component-name --standalone
```

## Building

To build the project run:

```bash
npm run build
```

## Linting

Check code quality with ESLint:

```bash
npm run lint
```

Fix linting issues automatically:

```bash
npm run lint:fix
```

## Testing

Execute unit tests with Vitest:

```bash
npm test
```

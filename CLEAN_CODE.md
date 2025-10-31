# Clean Code Improvement Plan - Pending Tasks

This document consolidates the remaining clean code improvements that have not yet been implemented from the previous planning documents.

## Pending Improvements

### 1. End-to-End Testing

- Implement comprehensive E2E tests using Playwright to cover critical user flows
- This was marked as incomplete in CLEAN_ORDER.md
- Current e2e tests are basic and need expansion

### 2. Monorepo Tooling

- Evaluate and adopt a monorepo tool (Yarn Workspaces, Nx, Turborepo) to:
  - Share types and utilities across client and server
  - Unify build/test scripts and streamline CI workflows
- This was marked as incomplete in CLEAN_ORDER.md

### 3. Adopt React Query (or SWR)

- Replace manual data fetching with React Query:
  - Create query hooks: `useJobsQuery`, `useUpdateJobMutation`, `useDeleteJobMutation`
  - Leverage caching, automatic retries, and query invalidation
- This was marked as incomplete in NEW_CLEAN.md
- Current implementation uses manual useState/useEffect hooks for data fetching
- **Status**: Planned for implementation (see CLEAN_PLAN.md)

### 4. Automate Code Style & Linting

- Configure Prettier and ESLint with strict rules
- Add a CI pipeline step to run linting and formatting checks
- This was marked as incomplete in NEW_CLEAN.md
- **Status**: ✅ Completed - ESLint and Prettier are configured with strict rules, and CI pipeline is in place

### 5. Expand Test Coverage

- Write unit tests for utilities: job selection, normalization functions
- Add component tests for `<JobCard>`, ensuring UI updates on status change, note update, and delete
- Create integration tests for critical flows using Playwright or Cypress
- This was marked as incomplete in NEW_CLEAN.md
- **Status**: ✅ Completed - Unit tests for utilities and component tests for JobCard are implemented

### 6. Frontend Architecture Improvements

- Implement proper feature-based folder structure in frontend:
  - Move all job-related code under `src/features/jobs/` with proper separation of concerns
  - Organize into `components`, `hooks`, `services`, `types` directories
- Extract shared UI components into `src/shared/ui` for reusability
- Create proper TypeScript interfaces for all API payloads and responses
- **Status**: ✅ Completed - Feature-based structure implemented with jobs, dashboard, and layout components properly organized

### 7. Backend Architecture Improvements

- Complete the Clean Architecture implementation:
  - Ensure all database operations are behind repository interfaces
  - Move business logic from controllers to use cases/services
  - Implement proper dependency injection
- Add comprehensive error handling middleware
- Implement request validation with Zod for all endpoints

## Additional Recommendations

### Monitoring and Error Tracking

- Integrate monitoring and error tracking (e.g., Sentry for frontend, Winston transports or Prometheus for backend)

### CI/CD Pipeline

- Establish a CI/CD pipeline with automated linting, testing, and deployment

### Documentation

- Define and document coding conventions and architecture guidelines in a CONTRIBUTING.md
- Review the component library for UI consistency and introduce design tokens or a theme system

### Performance Optimizations

- Add performance optimizations: lazy-load routes, code splitting, and memoization where needed

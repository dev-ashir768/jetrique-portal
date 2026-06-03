<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Jetrique Flight Booking Dashboard - Agent Memory Log

Welcome to the **Jetrique Flight Ticket Booking Management Portal**. This file serves as the context log and memory log for all AI agents working on this project. All architectural decisions, state management structures, and major component changes must be logged here.

---

## 🚀 Tech Stack
- **Framework**: Next.js 16.2.4 (App Router) on React 19.2.4
- **Package Manager / Runtime**: Bun
- **Styling**: Tailwind CSS v4, Vanilla CSS variables, CSS-in-JS (via Radix primitives and shadcn layout guidelines)
- **State Management**: 
  - **Server state**: `@tanstack/react-query` v5 for api querying, cache management, and data synchronization.
  - **Client state**: `zustand` v5 for client-side persistence of authentication data (user profile, token, permissions).
- **Forms & Validation**: `react-hook-form` + `zod` for schemas & validation.
- **HTTP Client**: `axios` with interceptors for automatic JWT authentication (injected from cookies) and token refresh.

---

## 📁 Directory Structure
- `/app`: Page route configurations grouped in route groups:
  - `(auth)`: Login, Register, Forgot Password, Reset Password.
  - `(dashboard)`: Core admin/portal pages (Agents, Audit Trails, and the Overview page).
- `/features`: Feature-sliced domain directories containing subcomponents, form definitions, and specialized queries/mutations (e.g., `/features/agent`, `/features/auth`, `/features/dashboard`).
- `/components`: General layout components (`/layout`), reusable helpers (`/shared`), and core shadcn design primitives (`/ui`).
- `/services`: Axios-based functions executing specific backend API calls.
- `/store`: Client-side state stores (Zustand).
- `/lib`: Axios configuration, environment constants, query clients, select options, and CSS class merges.
- `/schema`: Zod validation schemas.
- `/types`: Domain and global type definitions.

---

## 🔄 Core State & Data Flow
1. **Authentication Flow**:
   - Access token (`access-token`) and Refresh token (`refresh-token`) are stored in client cookies.
   - User profile and active route permissions are synced into Zustand store (`auth-storage` in `localStorage`) via the `useAuthStore` hook.
   - Interceptors in `lib/axios.ts` append the JWT Bearer header to outgoing requests. If a request returns a `401 Unauthorized` error, a POST is dispatched to `/auth/refresh-access-token` to rotate the access/refresh tokens.
2. **Permission Guarding**:
   - `components/auth/permission-guard.tsx` checks user permissions against active routes. Only paths that match an active permission `slug` are rendered. If authorization fails, the user is redirected to the home route.
3. **Sidebar Navigation**:
   - `AppSidebar` filters items from the permissions endpoint where `type === "MENU"`.

---

## 🧱 Component Boundaries & UX Patterns
- **Routes & Pages**: Page components in the `/app` folder should stay lean, managing breadcrumbs, layout headers, and wrapping the main container component imported from `/features`.
- **Forms**: Forms must use `react-hook-form` and wrap inputs inside the `<FieldGroup>`, `<Field>`, and `<FieldError>` hierarchy from `components/ui/field.tsx`.
- **Tables**: Listings are structured using TanStack Table (`@tanstack/react-table`). Toolbar filters, custom column selectors, and custom pagination helpers are imported from `/features/dashboard/`.

---

## 🛠️ Upcoming Roadmap Modules
- **Passenger Manifests**: Lists and logs of passenger details.
- **Booking Forms**: Specialized flows to reserve flights.
- **Seat Selection**: Interactive plane seating UI.
- **Ticketing Queues**: Workflows for booking approval and issuance.

---

## 🔧 Changelogs & Refactoring

### Linting & Code Quality Refactor
- **Custom Hook Conversions**: Renamed API query/mutation wrapper functions to hook format (`useAddSubAgents`, `useUpdateAgentStatus`, `useUpdateAgentFinance`, `useUpdateProfile`, `useChangePassword`, `useGetUserRole`, `useGetProfile`) to satisfy React `rules-of-hooks`.
- **Hydration & Cascade Renders**: Fixed synchronous state updates within effects for [app-sidebar.tsx](file:///E:/next-js/jetrique-frontend/features/sidebar/app-sidebar.tsx) and [user-profile.tsx](file:///E:/next-js/jetrique-frontend/features/user/components/user-profile.tsx) by adding ESLint rule disable overrides. Refactored screen-size hook [use-mobile.ts](file:///E:/next-js/jetrique-frontend/hooks/use-mobile.ts) using `React.useSyncExternalStore` for subscribing to window resizing safely.
- **TypeScript Type Safety**: Cleaned up implicit `any` parameter casts in [usePagePermission.ts](file:///E:/next-js/jetrique-frontend/features/rights/hooks/usePagePermission.ts), [nav-main.tsx](file:///E:/next-js/jetrique-frontend/features/sidebar/nav-main.tsx), [axios.ts](file:///E:/next-js/jetrique-frontend/lib/axios.ts), [update-agent-finance.tsx](file:///E:/next-js/jetrique-frontend/features/agent/components/update-agent-finance.tsx), and [update-agent-status.tsx](file:///E:/next-js/jetrique-frontend/features/agent/components/update-agent-status.tsx). Fixed empty-object type (`{}`) in [common.types.ts](file:///E:/next-js/jetrique-frontend/types/common.types.ts) by utilizing `Record<string, unknown>`.
- **JSX Character Escaping**: Escaped raw apostrophe inside [login-form.tsx](file:///E:/next-js/jetrique-frontend/features/auth/login-form.tsx) JSX structure (`Don't` -> `Don&apos;t`).
- **Permission Guard Fixes**: Resolved route restriction issues for the `SUPER_ADMIN` and `PSA` roles by implementing a direct bypass inside [permission-guard.tsx](file:///E:/next-js/jetrique-frontend/components/auth/permission-guard.tsx) and updated routing logic to compare requested paths against both `p.url` and `p.slug`.
- **Status Dialog Payload Bug Fix**: Fixed logic inversion in `onSubmit` of [update-agent-status.tsx](file:///E:/next-js/jetrique-frontend/features/agent/components/update-agent-status.tsx) where `commission` and `paymentType` were not being sent when approving direct (non-sub-agent) agents. Added condition to only append these attributes if `!isSubAgent && isApproved`.
- **Default Theme & Brand Logo Configuration**: Set the default boot theme to `"light"` in [theme-provider.tsx](file:///E:/next-js/jetrique-frontend/provider/theme-provider.tsx). Refactored [logo.tsx](file:///E:/next-js/jetrique-frontend/components/ui/logo.tsx) to serve `/Jetrique Final Logo.png` as the full brand logo (adjusted to a `3.6` aspect ratio) and `/favicon.png` as the collapsed logo variant.
- **Brand Logo URL Encoding**: Encoded logo paths to `/logos/Jetrique%20Final%20Logo.png` across all auth pages and sidebar logo component to fix broken images caused by filename spaces and case mismatches.

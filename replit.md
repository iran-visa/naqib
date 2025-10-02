# Overview

Al-Madina Center Management System is a comprehensive business management application designed for managing the Al-Madina Trading Center. The system provides a complete solution for managing shareholders, employees, customer balances, cleaning services, electricity expenses, and shop rental revenues. It features a bilingual interface (Arabic/Persian and English) with right-to-left (RTL) support and can be deployed both as a web application and as a standalone desktop application using Electron.

The application is built with modern web technologies and offers both online (PostgreSQL) and offline (SQLite) operation modes, making it suitable for various deployment scenarios including environments with limited internet connectivity.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using **React with TypeScript** and follows a modern component-based architecture:

- **UI Framework**: React 18 with TypeScript for type safety
- **Styling**: Tailwind CSS with custom RTL support and Persian/Arabic typography
- **Component Library**: Radix UI primitives with shadcn/ui components for consistent design
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

The design follows Persian business application standards with professional color schemes, RTL layout support, and Vazirmatn font for optimal Persian text rendering.

## Backend Architecture
The backend uses **Express.js with TypeScript** in an ESM (ES Modules) configuration:

- **Framework**: Express.js with TypeScript for API development
- **Database Layer**: Drizzle ORM supporting both PostgreSQL and SQLite
- **Storage Factory Pattern**: Abstracted storage interface allowing switching between database types
- **API Design**: RESTful API with consistent error handling and validation
- **Schema Validation**: Zod schemas shared between frontend and backend for type safety

The backend implements a storage factory pattern that enables seamless switching between PostgreSQL (for cloud deployment) and SQLite (for offline/desktop deployment) without changing the application logic.

## Data Storage Solutions
The system supports dual database configurations:

**PostgreSQL Mode (Online)**:
- Uses Neon serverless PostgreSQL for cloud deployment
- Connection pooling for scalability
- Full ACID compliance for data integrity

**SQLite Mode (Offline)**:
- Better-sqlite3 for desktop/offline deployment
- Local file-based storage in `./data/almadina.db`
- Automatic table creation and migration support

Both modes use identical Drizzle ORM schemas with database-specific adaptations, ensuring data consistency across deployment types.

## Desktop Application Integration
The application includes **Electron wrapper** for desktop deployment:

- Main process handles window management and server lifecycle
- Embedded Express server runs locally on available port
- Automatic SQLite database initialization for offline operation
- Cross-platform support (Windows, Linux, macOS)
- NSIS installer for Windows deployment

## Build and Deployment System
The project includes comprehensive build scripts:

- **Frontend Build**: Vite-based production build with asset optimization
- **Backend Build**: esbuild bundling for Node.js deployment
- **Electron Build**: Multi-platform desktop application packaging
- **Offline Build**: Complete standalone package with SQLite database

Build outputs are organized in separate directories (`dist/`, `dist-server/`, `dist-electron/`) for different deployment targets.

# External Dependencies

## Database Services
- **Neon PostgreSQL**: Serverless PostgreSQL for cloud deployment with WebSocket connections
- **Better-sqlite3**: High-performance SQLite3 bindings for offline/desktop mode

## UI and Styling
- **Google Fonts**: Vazirmatn for Persian text and Inter for Latin characters
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom RTL configurations
- **Lucide React**: Consistent icon library for UI components

## Development and Build Tools
- **Vite**: Fast build tool and development server with React plugin
- **TypeScript**: Type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for backend compilation
- **Electron Builder**: Cross-platform application packaging and distribution

## Data Management
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Runtime type validation and schema definition
- **XLSX & FileSaver**: Excel file generation and download functionality

## Desktop and Distribution
- **Electron**: Cross-platform desktop application framework
- **Concurrently**: Running multiple development processes simultaneously
- **Better-sqlite3**: Native SQLite bindings for desktop database operations

The application is designed to work entirely offline when deployed as a desktop application, with all dependencies either bundled or using local alternatives (SQLite instead of PostgreSQL).
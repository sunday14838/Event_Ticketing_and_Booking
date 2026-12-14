# Event Ticketing and Booking Platform

A collaborative Node.js project for building an event ticketing and booking platform. The system is designed to help event organisers publish events, manage ticket inventory, and handle attendee bookings while providing a reliable booking experience.

## Project Overview

The Event Ticketing and Booking Platform is a full-stack web application developed as a group capstone project.

The platform aims to support:

- Event creation and management.
- Ticket categories and inventory management.
- Event discovery and searching.
- Ticket booking and payment simulation.
- Booking cancellation and refunds.
- FIFO waitlist management.
- QR-code ticket generation and check-in.
- Role-based access for organisers, attendees, and staff.

**Development status:** Build 1 completed. Further functionality will be implemented progressively across the project milestones.

## Technology Stack

| Area | Technology |
|---|---|
| Backend runtime | Node.js 22.13+ |
| Programming language | JavaScript (ES Modules) |
| Frontend | HTML, CSS, JavaScript |
| Database | SQLite |
| Testing | Node.js built-in test runner |
| Version control | Git and GitHub |
| CI | GitHub Actions |

The project prioritises native Node.js capabilities and avoids unnecessary dependencies.

## Architecture

The application will follow a modular, layered structure:

```text
src/
├── domain/          # Core business rules and entities
├── services/        # Application use cases and business operations
├── repositories/    # Data access abstractions
├── db/              # Database connection and schema
├── lib/             # External service integrations
└── http/            # HTTP server, routing and controllers

scripts/             # Demonstrations and utility scripts
docs/                # Project documentation and AI development log
```

The domain layer should remain independent of HTTP, database and external infrastructure concerns.

## Getting Started

### Prerequisites

- Node.js 22.13 or later
- npm
- Git
- Visual Studio Code or another JavaScript editor

### Installation

Clone the repository:

```bash
git clone https://github.com/sunday14838/Event_Ticketing_and_Booking--Group101_Capstone_Project.git
```

Navigate into the project:

```bash
cd Event_Ticketing_and_Booking--Group101_Capstone_Project
```

Install dependencies:

```bash
npm ci
```

Before starting the server, set private `JWT_SECRET` and
`TICKET_TOKEN_SECRET` environment variables. They sign login and ticket
tokens separately; never reuse either value or commit them to the repository.
For example, in PowerShell:

```powershell
$env:JWT_SECRET = [Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
$env:TICKET_TOKEN_SECRET = [Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
npm start
```

The server opens its homepage in your default browser after it starts. To
disable this (for example, on a headless machine), set
`$env:OPEN_BROWSER = "false"` before running `npm start`.

See [.env.example](.env.example) for the required variable names and
[docs/security-checklist.md](docs/security-checklist.md) for the security
controls.

## Available Commands

| Command | Description |
|---|---|
| `npm run demo` | Runs the Build 1 booking demonstration |
| `npm run benchmark` | Compares Map lookup with Array.find |
| `npm test` | Runs automated tests |

## Development Workflow

All contributors must follow the team branching workflow.

1. Pull the latest changes from `main`.
2. Create a branch for your assigned task.
3. Implement only the assigned task.
4. Run relevant tests locally.
5. Commit changes using clear commit messages.
6. Push your branch to GitHub.
7. Open a Pull Request targeting `main`.
8. Wait for required CI checks and reviews.
9. Merge only after all repository requirements are satisfied.

### Branch Naming Convention

Use the following format:

```text
feature/<task-name>
```

Examples:

```text
feature/event-management
feature/ticket-booking
feature/event-search
feature/user-authentication
feature/payment-integration
feature/waitlist-management
feature/qr-checkin
```

Other branch prefixes:

- `fix/<task-name>` — bug fixes.
- `docs/<task-name>` — documentation changes.
- `test/<task-name>` — test-related changes.
- `chore/<task-name>` — maintenance and configuration.

Do not push directly to `main`.

## Pull Request Requirements

Every contribution must be submitted through a Pull Request.

Before requesting a merge:

- Ensure the application runs correctly.
- Run relevant automated tests.
- Provide a clear Pull Request title and description.
- Explain what was changed and why.
- Reference related issues where applicable.
- Resolve review feedback.
- Ensure required GitHub Actions checks pass.

The `main` branch is protected by repository rules.

## Engineering Guidelines

- Use modern JavaScript and ES Modules.
- Keep modules focused and maintainable.
- Validate inputs and handle errors properly.
- Represent monetary values using whole smallest currency units, such as kobo or cents.
- Avoid hardcoding secrets and credentials.
- Keep business logic separate from infrastructure.
- Write meaningful tests for new functionality.
- Document important architectural decisions.

## Project Milestones

The project will be developed in nine progressive builds:

1. Domain core and booking rules.
2. Search, sorting and initial automated tests.
3. Application architecture and server foundation.
4. REST API implementation.
5. SQLite persistence and overselling prevention.
6. Frontend implementation.
7. Authentication and role-based access.
8. Refunds, waitlists and booking expiry.
9. QR check-in, CI and security improvements.

## Documentation

Project documentation and development records are maintained in the `docs/` directory.

## Team Collaboration

All contributors are expected to:

- Communicate progress and blockers.
- Work only on assigned tasks.
- Keep branches focused.
- Avoid committing generated files, credentials or local database files.
- Review changes carefully before requesting a merge.

## License

License information will be added when the project team agrees on the appropriate license.
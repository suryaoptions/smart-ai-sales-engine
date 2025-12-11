# Development Workflow & Contributing Guide

This document outlines the standard development protocols for the **Smart AI Sales Engine** team.

## 1. GitHub Repository Setup

*   **Repository Name:** `smart-ai-sales-engine`
*   **Organization:** [Your Organization]
*   **Access Control:** All developers must have **'Write'** access to the repository to create branches and manage pull requests.

## 2. Branching Strategy

We adopt a strict **feature-branch workflow** to ensure code stability and quality.

### Protected Branches
*   **`main` (Production):** Contains only stable, production-ready code. **Direct pushes to `main` are strictly prohibited.**
*   **`staging` (Development):** The integration branch for merging feature branches and conducting QA testing before release.

### Feature Branches
Developers must create a new branch for every task or ticket. Do not work directly on `staging` or `main`.

**Naming Convention:**
*   **New Features:** `feat/[feature-name]` (e.g., `feat/add-client-portal-login`)
*   **Bug Fixes:** `fix/[bug-name]` (e.g., `fix/chatbot-display-bug`)
*   **Chore/Maintenance:** `chore/[task-name]` (e.g., `chore/update-dependencies`)

## 3. Pull Request (PR) Policy

All code changes must be submitted via Pull Request.

1.  **Target Branch:** All feature/bugfix PRs must target the **`staging`** branch.
2.  **Code Review:** A minimum of **one code review approval** from a peer is required before merging.
3.  **Production Release:** The `staging` branch is merged into `main` only after successful QA testing and validation.

## 4. Setup & Installation

To contribute to this project:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/[org]/smart-ai-sales-engine.git
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Start the development server:**
    ```bash
    npm run dev
    ```

# TNN Coaching

A high-performance, single-page web application built for TNN Coaching. The platform is architected to deliver sub-second page loads and an optimized mobile experience with zero recurring monthly infrastructure overhead.

## Architecture and Cost Strategy

The project is structured around a strict zero-cost operational mandate:

- **Frontend Framework:** Next.js utilizing App Router.
- **Compilation Strategy:** Strict Static Site Generation (SSG). The application compiles down to raw HTML, CSS, and client-side JavaScript, eliminating the need for server-side compute resources.
- **Styling Engine:** Tailwind CSS utilizing a centralized design system configuration for global design tokens.
- **Hosting Target:** Firebase Hosting (Spark Plan). Served over Google's global CDN entirely within the free tier.

## Getting Started

### Prerequisites

Ensure you have Node.js (v18 or higher) installed.

### Installation

Clone the repository and install dependencies:

```bash
git clone [https://github.com/joshhallan/tnn-coaching.git](https://github.com/joshhallan/tnn-coaching.git)
cd tnn-coaching
npm install
```

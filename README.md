# node-tracing-example

A minimal Fastify + OpenTelemetry example that sends traces to an OTLP collector and instruments HTTP and Knex (PostgreSQL).

## What's included

- **Fastify** server with a single route: `GET /alunos` (returns students from the database, with demo behavior that varies by request count).
- **OpenTelemetry** Node SDK with:
  - **OTLP HTTP exporter** (trace endpoint configurable via `TRACE_EXPORTER_URL`, gzip compression).
  - **HTTP instrumentation** (outgoing/incoming HTTP spans).
  - **Knex instrumentation** (database query spans).
- **PostgreSQL** via Knex; schema is created and seeded on startup (`cursos`, `alunos`).

## Prerequisites

- Node.js (project uses `"type": "module"` and runs with `tsx`).
- PostgreSQL (for the app database).
- (Optional) An OTLP-compatible collector listening on `http://localhost:4318` (e.g. [OpenTelemetry Collector](https://opentelemetry.io/docs/collector/) or Jaeger’s OTLP ingest).

## Setup

1. **Clone and install**

   ```bash
   git clone https://github.com/arthurthorp/node-tracing-example.git
   cd node-tracing-example
   npm install
   ```

2. **Environment**

   Create a `.env` with your PostgreSQL connection string and optional trace exporter URL:

   ```env
   DATABASE_URL=postgresql://user:password@localhost:5432/your_db
   TRACE_EXPORTER_URL=http://localhost:4318/v1/traces
   ```

   - `DATABASE_URL` — required; PostgreSQL connection for Knex.
   - `TRACE_EXPORTER_URL` — optional; OTLP HTTP endpoint for traces (defaults to `http://localhost:4318/v1/traces` if unset).

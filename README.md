# Bulk Order Assignment System

A Node.js + Express + MySQL backend for assigning thousands of orders to couriers efficiently using bulk processing, database transactions, and locking.

## Features
- **Bulk Assignment Engine**: Assigns orders in batches (configurable size) with transaction safety.
- **Race Condition Handling**: Uses `PROCESSING` status updates + `FOR UPDATE` row locks to prevent double assignment or capacity overflow.
- **Courier Selection Strategy**: Supports `MAX_REMAINING_CAPACITY` and generic selection.
- **Retry Mechanism**: Exponential backoff for failed assignments via `assignment_failures` table and a worker script.
- **REST APIs**: Endpoints for fetching orders, couriers, triggering jobs, and viewing status.

## Prerequisites
- Node.js (v14+)
- MySQL (v5.7+ or v8.0+)

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   - Rename `.env.example` (or use provided `.env`) and update DB credentials.
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=bulk_order_db
   ```
   - Ensure you create the database `bulk_order_db` in MySQL first:
     ```sql
     CREATE DATABASE bulk_order_db;
     ```

3. **Initialize Database**
   Run the setup script to create tables and seed data:
   ```bash
   node scripts/setupDb.js
   ```

4. **Start Server**
   ```bash
   npm start
   # OR for development
   npm run dev
   ```
   Server runs on port 3000.

## API Endpoints

### 1. Fetch Unassigned Orders
`GET /api/orders/unassigned`
- Query Params: `page`, `limit`, `city`, `zone`
- Example: `GET /api/orders/unassigned?city=Mumbai`

### 2. Fetch Available Couriers
`GET /api/couriers/available`
- Query Params: `city` (required), `zone`, `date`
- Example: `GET /api/couriers/available?city=Mumbai&date=2026-01-17`

### 3. Bulk Assign Orders
`POST /api/assignments/bulk`
- Body:
  ```json
  {
    "batch_size": 50,
    "strategy": "MAX_REMAINING_CAPACITY",
    "date": "2026-01-17"
  }
  ```
- Response: `job_id`

### 4. View Job Status
`GET /api/assignments/jobs/:jobId`
- Returns status, counts, and failures.

## Retry Worker
To process failed assignments, run the worker script (can be scheduled via Cron):
```bash
node scripts/retryFailedAssignments.js
```

## Folder Structure
- `src/controllers`: Request handlers
- `src/services`: Business logic & transaction management
- `src/repositories`: Database queries
- `src/routes`: API routes
- `sql`: SQL schema and seed files
- `scripts`: Utility scripts

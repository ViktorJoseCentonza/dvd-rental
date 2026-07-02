# DVD Rental API

## Stack

- ASP.NET Core Web API (.NET 8)
- Entity Framework Core
- SQLite

## Requirements

- .NET 8 SDK

## Setup and Run

1. Navigate to the backend folder:

```bash
cd DvdRental.Api
```

2. Restore the dependencies:

```bash
dotnet restore
```

3. Apply the migrations and create the database:

```bash
dotnet ef database update
```

This command will:

- Create the SQLite database
- Create all required tables
- Apply the existing migrations
- Seed the initial DVD catalog

4. Start the API:

```bash
dotnet run
```

The API will be available at:

```
http://localhost:5228
```

---

## Implemented Features

- Customer management (CRUD)
- DVD catalog management (CRUD)
- Rental creation with availability validation
- DVD return handling
- Rental history
- Search and filtering
- Automatic available copies calculation

---

## API Endpoints

### Customers

```text
GET    /api/customers
GET    /api/customers/{id}
POST   /api/customers
PUT    /api/customers/{id}
DELETE /api/customers/{id}
```

### DVDs

```text
GET    /api/dvds
GET    /api/dvds/{id}
POST   /api/dvds
PUT    /api/dvds/{id}
DELETE /api/dvds/{id}
```

### Rentals

```text
GET    /api/rentals
GET    /api/rentals/{id}
POST   /api/rentals
PUT    /api/rentals/{id}/return
DELETE /api/rentals/{id}
```

### Rental History Filters

```text
GET /api/rentals?customerId={id}

GET /api/rentals?title={title}

GET /api/rentals?customerId={id}&title={title}
```

---

## Notes

- Returned rentals are preserved as historical records.
- A rental is considered active when `ActualReturnDate` is `null`.
- Available copies are calculated dynamically as **Total Copies − Active Rentals**.
- Rentals are intentionally immutable after creation. A rental can only be **created**, **returned**, or **deleted**.
- Business validation (duplicate customers/DVDs, unavailable copies, invalid dates, etc.) is handled by the API before any data is persisted.
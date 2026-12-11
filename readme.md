# ProcureFlow – SAP-Based Procure-to-Pay Management System

A web-based procurement management application built using **SAP Cloud Application Programming Model (CAP), SAPUI5, Node.js, OData V4, and SQLite**.

ProcureFlow streamlines the Procure-to-Pay (P2P) workflow by managing supplier information, purchase requisitions, managerial approvals, purchase orders, and goods receipts through a centralized interface.

---

## Overview

ProcureFlow demonstrates how procurement operations can be digitized through an SAP-oriented application architecture.

The application provides a structured workflow from purchase requisition creation to purchase order generation and goods receipt tracking.

### Key Objectives

- Digitize procurement workflows.
- Centralize supplier information.
- Enable managerial approval and rejection of purchase requisitions.
- Generate purchase orders from approved requisitions.
- Track goods received against purchase orders.
- Provide a user-friendly procurement interface.

---

## Features

| Module | Functionality |
|---|---|
| Supplier Management | Create, view, update, and delete supplier records |
| Purchase Requisitions | Create and track purchase requests |
| Approval Workflow | Approve or reject pending requisitions |
| Purchase Order Management | Generate purchase orders for approved requisitions |
| Goods Receipt | Record received quantities against purchase orders |
| Status Tracking | Track procurement progress through different stages |
| OData Integration | Exchange application data through OData V4 services |
| Database Management | Persist application data using SQLite |

---

## Application Workflow

```text
Supplier Management
        |
        v
Purchase Requisition
        |
        v
Manager Approval
        |
   +----+----+
   |         |
Approved  Rejected
   |
   v
Purchase Order Generation
   |
   v
Goods Receipt
   |
   v
Procurement Status Tracking
```

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | SAPUI5 |
| Backend | SAP CAP (Node.js) |
| Programming Language | JavaScript |
| API | OData V4 |
| Database | SQLite |
| Runtime | Node.js |
| Development Environment | Visual Studio Code |
| Version Control | Git and GitHub |

---

## Application Screenshots

Add screenshots of your actual running application in the `docs/screenshots/` directory.

### 1. Supplier Management

Manage supplier details, including names, email addresses, phone numbers, addresses, and status.

![Supplier Management](docs/screenshots/supplier-management.png)

### 2. Purchase Requisition Management

Create purchase requisitions by entering requester details, department, item description, quantity, and estimated price.

![Purchase Requisitions](docs/screenshots/purchase-requisitions.png)

### 3. Approval Workflow

Managers can approve or reject pending purchase requisitions.

![Approval Workflow](docs/screenshots/approval-workflow.png)

### 4. Purchase Order Management

Generate purchase orders from approved requisitions and associate them with suppliers.

![Purchase Orders](docs/screenshots/purchase-orders.png)

### 5. Goods Receipt Management

Record received quantities against purchase orders and monitor receipt progress.

![Goods Receipts](docs/screenshots/goods-receipts.png)

---

## Project Structure

```text
ProcureFlow/
│
├── app/
│   └── procurement-ui/
│       ├── webapp/
│       │   ├── controller/
│       │   │   └── App.controller.js
│       │   ├── view/
│       │   │   └── App.view.xml
│       │   ├── Component.js
│       │   ├── manifest.json
│       │   └── index.html
│       │
│       └── ui5.yaml
│
├── db/
│   ├── schema.cds
│   └── data/
│       └── procureflow-Suppliers.csv
│
├── srv/
│   └── procurement-service.cds
│
├── package.json
├── package-lock.json
└── README.md
```

---

## Getting Started

### Prerequisites

Install the following:

- Node.js
- npm
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/jayadharinidhari-ai/Procureflow_SAPservices.git
```

### 2. Navigate to the Project

```bash
cd Procureflow_SAPservices
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Application

```bash
cds watch
```

### 5. Open the Application

Frontend:

```text
http://localhost:4004/procurement-ui/webapp/index.html
```

OData Service:

```text
http://localhost:4004/odata/v4/procurement/
```

OData Metadata:

```text
http://localhost:4004/odata/v4/procurement/$metadata
```

---

## Backend Service

The application exposes procurement entities through an OData V4 service.

**Service Name:** `ProcurementService`

**Available Entities:**

- Suppliers
- PurchaseRequisitions
- PurchaseOrders
- GoodsReceipts
- SupplierInvoices

---

## Future Enhancements

- Integration with a live SAP S/4HANA system.
- Role-based access control for procurement users and managers.
- Advanced procurement analytics and KPI dashboards.
- Automated invoice verification.
- Email notifications for approval workflows.
- Cloud deployment and persistent database integration.

---

## Project Scope

ProcureFlow is currently a standalone application developed using SAP CAP and SAPUI5 technologies. It demonstrates SAP-oriented procurement workflows but is **not yet connected to a live SAP S/4HANA ERP instance**.

The current implementation uses SQLite for local data persistence.

---

## Author

**Jayadharini Radhakrishnan**

Computer Science and Engineering | AI & ML

GitHub: [jayadharinidhari-ai](https://github.com/jayadharinidhari-ai)

---

## License

This project is developed for educational and portfolio demonstration purposes.

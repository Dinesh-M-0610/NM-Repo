# RePlastix Inventory Automation System

## 📌 Overview

RePlastix Inventory Automation System is a Salesforce-based solution designed to streamline plastic waste inventory management, automate low-stock handling, enforce data security, and provide actionable insights through reporting.

The system focuses on:

* Efficient inventory tracking
* Automated replenishment workflows
* Role-based secure data access
* Real-time operational visibility

---

## 🎯 Objectives

* Automate inventory monitoring and stock management
* Reduce manual intervention in replenishment processes
* Ensure secure and role-based data access
* Provide real-time insights through reports and dashboards
* Improve coordination between departments

---

## 🏗️ System Architecture

The system is built entirely on the Salesforce platform using a mix of declarative and programmatic components.

### Architecture Components

* **Data Layer**: Custom Objects (Product, Orders, Inventory Logs, Replenishment Requests)
* **Logic Layer**:

  * Flow Builder (primary automation)
  * Apex (minimal logic for validation/processing)
* **Security Layer**:

  * Roles
  * Profiles
  * Field-Level Security
* **Presentation Layer**:

  * Salesforce Lightning UI
  * Reports & Dashboards

---

## 🧩 Data Model

### Entities and Fields

#### 1. Product

* Name (Text)
* Stock Quantity (Number)
* Threshold Level (Number)

#### 2. Order

* Product (Lookup → Product)
* Quantity (Number)
* Status (Pending / Completed / Low Stock)

#### 3. Inventory Log

* Product (Lookup → Product)
* Change Amount (Number)
* Type (Added / Removed)

#### 4. Replenishment Request

* Product (Lookup → Product)
* Status (Pending / Approved / Rejected)

#### 5. Task (Standard Object)

* Linked to Product for action tracking

---

## 🔗 Entity Relationship Flow

```
Product
 ├── Order (1:M)
 ├── Inventory Log (1:M)
 ├── Replenishment Request (1:M)
 └── Task (1:M)
```

---

## 🔐 Security Model

### Roles

* **Admin**

  * Full system control
* **Warehouse Manager**

  * Handles approvals and stock updates
* **Staff**

  * Limited access (view and basic operations)

### Profiles & Permissions

* Object-level permissions (CRUD control)
* Field-level security (sensitive data protection)
* Record-level access using role hierarchy

---

## ⚙️ Automation Workflows

### 🔁 Workflow 1: Low Stock Detection

**Trigger:** Product record update

**Condition:**

```
Stock Quantity < Threshold Level
```

**Actions:**

1. Create Task for responsible user
2. Generate Replenishment Request
3. Update related Orders → Status = "Low Stock"

---

### 🔁 Workflow 2: Replenishment Notification

**Trigger:** Replenishment Request creation

**Actions:**

* Send Email Notification to Warehouse Manager

---

## 🔄 Process Flow Diagram

```
[Stock Update]
      ↓
[Check Threshold]
      ↓
[Stock < Threshold?] ── No ──> [End]
      ↓ Yes
[Create Task]
      ↓
[Create Replenishment Request]
      ↓
[Send Email Notification]
      ↓
[Await Approval]
```

---

## ✅ Approval Process Flow

```
[Replenishment Request Created]
            ↓
     [Pending Status]
            ↓
   [Manager Reviews Request]
        ↓         ↓
   Approve     Reject
      ↓           ↓
[Increase Stock] [Mark Rejected]
      ↓
[Update Status: Approved]
```

---

## 🧠 Business Logic

### Order Validation

* Prevent order creation if:

  ```
  Order Quantity > Available Stock
  ```

### Stock Update Logic

* On Order Completion:

  * Reduce Product Stock
* On Replenishment Approval:

  * Increase Product Stock

---

## 📊 Reporting & Analytics

### Reports Created

1. **Low Stock Products**
2. **Pending Replenishment Requests**
3. **Inventory Changes**
4. **Orders by Status**

---

### Dashboard KPIs

* Total Products
* Low Stock Items
* Pending Requests
* Order Distribution

---

## 🛠️ Implementation Steps

1. Create custom objects and fields
2. Define relationships (lookup fields)
3. Configure roles and profiles
4. Implement validation rules
5. Build flows for automation
6. Set up approval process
7. Configure email alerts
8. Create reports and dashboards

---

## ⚠️ Constraints & Design Decisions

* Minimized use of Apex (Flow-first approach)
* No external integrations
* Focus on simplicity and correctness
* Avoid overengineering

---

## 🚀 Future Enhancements

* Integration with external supply chain APIs
* Advanced analytics using Einstein Analytics
* Mobile app integration
* Real-time notifications using event-driven architecture

---

## 📌 Conclusion

The RePlastix Inventory Automation System demonstrates how Salesforce can be effectively used to build a secure, automated, and scalable inventory management solution with minimal code.

The project emphasizes:

* Declarative development
* Clean data modeling
* Efficient workflow automation
* Role-based access control

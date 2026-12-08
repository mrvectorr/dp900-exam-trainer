// Domain 2: Identify considerations for relational data on Azure (20-25%) — 125 Questions (Standard & Hard)
window.DP900_BANK_RELATIONAL = [
  {
    id: 126,
    source: "Microsoft Learn",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "A database administrator needs to ensure high availability and disaster recovery for a SQL Server instance. Which Azure service should they use to achieve this?",
    choices: ["Azure SQL Managed Instance", "Azure SQL VM", "Azure Data Factory"],
    correct: 0,
    explanation: "Azure SQL Managed Instance is a PaaS offering for full SQL Server instances with built-in automated High Availability (HA) and Disaster Recovery (DR). On an Azure SQL VM (IaaS), the DBA must configure HA/DR manually.",
    memoryTip: "Backups, security, permissions & uptime = Database Administrator (DBA)."
  },
  {
    id: 127,
    source: "Microsoft Learn",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Your company needs to ensure high availability and automated updates for its cloud-based database solution. Which Azure SQL service offers 99.995% availability and automated management?",
    choices: ["Azure SQL Database", "Azure SQL Managed Instance", "SQL Server on Azure Virtual Machines"],
    correct: 0,
    explanation: "Azure SQL Database is a fully managed PaaS offering with up to 99.995% availability SLA (Business Critical / Zone-redundant) and zero OS/patching maintenance.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 128,
    source: "Microsoft Learn",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Your organization wants to migrate its on-premises SQL Server database to Azure. The database has complex queries and requires full administrative rights over the DBMS and operating system. Which Azure SQL service would best meet these requirements?",
    choices: ["SQL Server on Azure Virtual Machines", "Azure SQL Database", "Azure SQL Managed Instance"],
    correct: 0,
    explanation: "Full administrative control over the operating system (OS) and DBMS is ONLY available in IaaS: SQL Server on Azure Virtual Machines.",
    memoryTip: "Need full OS admin control or legacy SQL features? Always choose SQL Server on Azure VM (IaaS)."
  },
  {
    id: 129,
    source: "Microsoft Learn",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Your organization is considering using PostgreSQL due to its support for custom data types and non-relational properties. Which Azure service should be utilized?",
    choices: ["Azure Database for PostgreSQL", "Azure SQL Managed Instance", "Azure SQL Database"],
    correct: 0,
    explanation: "Azure Database for PostgreSQL is Azure's managed PaaS offering for PostgreSQL, supporting custom types, extensions, and JSONB.",
    memoryTip: "JSON = Semi-structured, human-readable text with flexible nested attributes."
  },
  {
    id: 130,
    source: "Microsoft Learn",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "An enterprise requires a database solution that allows for integration with Microsoft Entra ID for authentication and provides high availability. Which Azure SQL service fits these requirements?",
    choices: ["Azure SQL Database", "SQL Server on Azure Virtual Machines", "Azure SQL Managed Instance"],
    correct: 0,
    explanation: "Azure SQL Database natively integrates with Microsoft Entra ID and includes built-in PaaS high availability for cloud-native apps.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 131,
    source: "Microsoft Learn",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "If you need to implement a database solution with built-in high availability and automated threat detection, which Azure SQL service provides these features natively?",
    choices: ["Azure SQL Database", "SQL Server on Azure Virtual Machines", "Azure SQL Managed Instance"],
    correct: 0,
    explanation: "Azure SQL Database includes Microsoft Defender for SQL (automated threat detection), automatic tuning, and built-in HA out of the box.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 132,
    source: "Microsoft Learn",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "A company wants to quickly deploy a new cloud-based application with minimal administrative tasks. The application requires a scalable database service with high availability. Which Azure SQL service should they implement?",
    choices: ["Azure SQL Database", "Azure SQL Managed Instance", "SQL Server on Azure Virtual Machines"],
    correct: 0,
    explanation: "For new cloud apps requiring minimal admin overhead and fast scaling, Azure SQL Database is the recommended PaaS service.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 133,
    source: "Microsoft Learn",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Which of the following is a unique characteristic of Azure SQL Managed Instance compared to other Azure SQL services?",
    choices: [
      "It supports instance-level dependencies like linked servers.",
      "It requires users to manage server updates and backups.",
      "It offers elastic pools for sharing resources across databases."
    ],
    correct: 0,
    explanation: "Azure SQL Managed Instance provides near-100% SQL Server instance compatibility including Linked Servers, SQL Server Agent, and Service Broker. Elastic pools belong to Azure SQL Database.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 134,
    source: "Microsoft Learn",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "A tech company needs a scalable database solution for their new cloud application that minimizes costs and administrative efforts. They expect variable loads and require quick scaling. Which Azure SQL service is most appropriate?",
    choices: ["Azure SQL Database with serverless configuration", "SQL Server on Azure Virtual Machines", "Azure SQL Managed Instance"],
    correct: 0,
    explanation: "Azure SQL Database Serverless automatically scales compute and auto-pauses during idle periods, billing per second.",
    memoryTip: "Variable traffic + auto-pause when idle = Azure SQL Database Serverless."
  },
  {
    id: 135,
    source: "Microsoft Learn",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "A financial services company needs a database solution that integrates with Microsoft Entra ID and requires minimal changes to their existing SQL Server applications. Which Azure service meets these requirements?",
    choices: ["SQL Server on Azure Virtual Machines", "Azure SQL Managed Instance", "Azure SQL Database"],
    correct: 1,
    explanation: "Migrating existing SQL Server apps with minimal code changes (Lift-and-Shift) + PaaS benefits + Entra ID = Azure SQL Managed Instance.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 136,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL statements belong to DDL (Data Definition Language)?",
    choices: ["CREATE, ALTER, DROP", "SELECT, INSERT, UPDATE, DELETE", "GRANT, REVOKE, DENY"],
    correct: 0,
    explanation: "DDL (CREATE, ALTER, DROP) defines or modifies database objects (tables, views, indexes). DML modifies data rows; DCL manages permissions.",
    memoryTip: "DDL = Structure (CAD: Create, Alter, Drop) | DML = Data (SIUD: Select, Insert, Update, Delete)."
  },
  {
    id: 137,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL statements belong to DML (Data Manipulation Language)?",
    choices: ["SELECT, INSERT, UPDATE, DELETE", "CREATE, ALTER, DROP", "GRANT, REVOKE, DENY"],
    correct: 0,
    explanation: "DML queries and modifies rows inside tables: SELECT, INSERT, UPDATE, DELETE (and MERGE).",
    memoryTip: "DML manipulates data rows: SELECT, INSERT, UPDATE, DELETE."
  },
  {
    id: 138,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Which SQL category includes `GRANT`, `REVOKE`, and `DENY`?",
    choices: ["DCL (Data Control Language)", "DDL (Data Definition Language)", "DML (Data Manipulation Language)"],
    correct: 0,
    explanation: "DCL (Data Control Language) controls user permissions and access rights to database objects.",
    memoryTip: "DCL = Control permissions (GRANT, REVOKE, DENY — DENY always overrides GRANT)."
  },
  {
    id: 139,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What does `TRUNCATE TABLE Orders;` do, and which SQL category does it belong to?",
    choices: [
      "Removes all rows from Orders quickly without logging individual row deletions, and is a DDL statement.",
      "Deletes only rows where OrderID > 100, and is a DML statement.",
      "Deletes the table structure itself so Orders no longer exists."
    ],
    correct: 0,
    explanation: "TRUNCATE TABLE is a DDL operation that deallocates data pages to empty a table rapidly while keeping the table schema intact (unlike DROP TABLE).",
    memoryTip: "DDL = Structure (CAD: Create, Alter, Drop) | DML = Data (SIUD: Select, Insert, Update, Delete)."
  },
  {
    id: 140,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What is the primary purpose of Database Normalization?",
    choices: [
      "To reduce data redundancy and improve data integrity by organizing data into related tables.",
      "To duplicate every column across all tables for faster Power BI rendering.",
      "To convert SQL tables into JSON files."
    ],
    correct: 0,
    explanation: "Normalization eliminates duplicate data and prevents insert/update/delete anomalies.",
    memoryTip: "Normalization = eliminate duplicate data (OLTP); Denormalization = optimize read speed (OLAP)."
  },
  {
    id: 141,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "In First Normal Form (1NF), what rule must every table follow?",
    choices: [
      "Each column must contain atomic (single, indivisible) values, and there are no repeating groups/arrays.",
      "Every non-key column must be duplicated in three tables.",
      "Tables must not have a primary key."
    ],
    correct: 0,
    explanation: "1NF requires atomic values per cell (no comma-separated lists like 'red, blue' in one cell) and a unique primary key.",
    memoryTip: "Key takeaway: 1NF requires atomic values per cell (no comma-separated lists like 'red, blue' in one cell) and a unique primary key."
  },
  {
    id: 142,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What does Third Normal Form (3NF) eliminate beyond 2NF?",
    choices: [
      "Transitive dependencies (non-key columns depending on another non-key column instead of directly on the primary key).",
      "All foreign keys.",
      "All numeric columns."
    ],
    correct: 0,
    explanation: "In 3NF, every non-key attribute must depend on 'the key, the whole key, and nothing but the key'—no transitive dependencies (e.g., ZipCode -> City stored in Customers).",
    memoryTip: "Key takeaway: In 3NF, every non-key attribute must depend on 'the key, the whole key, and nothing but the key'—no transitive dependencies (e.g., ZipCod..."
  },
  {
    id: 143,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "You have 20 multi-tenant SaaS databases with unpredictable usage spikes at different times of day. Which Azure SQL Database feature lets them share a pool of compute/storage resources to save cost?",
    choices: ["Azure SQL Database Elastic Pools", "SQL Server on Azure VM", "Azure Table Storage"],
    correct: 0,
    explanation: "Elastic Pools allow multiple Azure SQL Databases to share a common pool of eDTUs/vCores, ideal for SaaS apps where databases peak at different times.",
    memoryTip: "Multiple SaaS databases sharing one resource pool = Elastic Pools (Azure SQL DB)."
  },
  {
    id: 144,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Which statement about `Azure SQL Database` vs `Azure SQL Managed Instance` is TRUE?",
    choices: [
      "Azure SQL Database does NOT support cross-database queries using three-part names (`db.schema.table`) natively, whereas Managed Instance DOES.",
      "Azure SQL Managed Instance supports Serverless auto-pause.",
      "Azure SQL Database gives you RDP access to Windows Server."
    ],
    correct: 0,
    explanation: "Managed Instance provides instance-level scope (cross-DB queries, SQL Agent, Linked Servers). Serverless auto-pause is only in Azure SQL Database.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 145,
    source: "MS Learn Lab",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "In the DP-900 SQL Lab (`dp900-01-sql-lab`), you run `SELECT ProductID, Name, ListPrice FROM SalesLT.Product WHERE Color = 'Black';` — What does `SalesLT` represent?",
    choices: ["The schema name", "The column name", "The Azure region"],
    correct: 0,
    explanation: "In `SalesLT.Product`, `SalesLT` is the database schema (a logical namespace grouping tables) and `Product` is the table name.",
    memoryTip: "Key takeaway: In `SalesLT.Product`, `SalesLT` is the database schema (a logical namespace grouping tables) and `Product` is the table name."
  },
  {
    id: 146,
    source: "MS Learn Lab",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "In T-SQL, what does an `INNER JOIN` between `Orders` and `Customers` return?",
    choices: [
      "Only rows where there is a matching CustomerID in BOTH tables.",
      "All rows from Orders, even if there is no matching Customer.",
      "All rows from both tables regardless of matching."
    ],
    correct: 0,
    explanation: "INNER JOIN returns only the intersection—rows that satisfy the join condition in both tables. LEFT JOIN returns all left rows + matches.",
    memoryTip: "Key takeaway: INNER JOIN returns only the intersection—rows that satisfy the join condition in both tables"
  },
  {
    id: 147,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is the difference between `WHERE` and `HAVING` in a SQL `SELECT` query?",
    choices: [
      "`WHERE` filters individual rows BEFORE grouping; `HAVING` filters aggregated groups AFTER `GROUP BY`.",
      "`HAVING` filters rows before grouping; `WHERE` filters after `GROUP BY`.",
      "They are identical and interchangeable in all queries."
    ],
    correct: 0,
    explanation: "Use `WHERE` on raw row columns (e.g., `WHERE Year = 2026`), and `HAVING` on aggregate results (e.g., `HAVING SUM(Sales) > 10000`).",
    memoryTip: "WHERE filters rows BEFORE GROUP BY; HAVING filters aggregated groups AFTER GROUP BY."
  },
  {
    id: 148,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What is a SQL `View`?",
    choices: [
      "A virtual table whose contents are defined by a saved `SELECT` query.",
      "A physical backup file on disk.",
      "A tool for patching Windows Server."
    ],
    correct: 0,
    explanation: "A View acts like a virtual table without storing duplicate row data (unless indexed), simplifying complex joins and restricting column access.",
    memoryTip: "Key takeaway: A View acts like a virtual table without storing duplicate row data (unless indexed), simplifying complex joins and restricting column ac..."
  },
  {
    id: 149,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What is a `Stored Procedure`?",
    choices: [
      "A precompiled set of SQL statements saved in the database that can accept parameters and execute DML/DDL logic.",
      "A read-only CSV export.",
      "A firewall rule in Azure Portal."
    ],
    correct: 0,
    explanation: "Stored Procedures encapsulate reusable SQL logic, accept input/output parameters, and can modify data.",
    memoryTip: "Key takeaway: Stored Procedures encapsulate reusable SQL logic, accept input/output parameters, and can modify data."
  },
  {
    id: 150,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "How many Clustered Indexes can a single relational table have, and why?",
    choices: [
      "Only ONE, because a clustered index defines the actual physical sort order of the data rows in the table.",
      "Up to 999, just like non-clustered indexes.",
      "Zero, relational tables only support non-clustered indexes."
    ],
    correct: 0,
    explanation: "A table's rows can only be physically sorted in one order, so there can only be one Clustered Index per table.",
    memoryTip: "Clustered = physical sort order of the table (only 1 per table!); Non-clustered = separate lookup index (many allowed)."
  },
  {
    id: 151,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is a potential downside of creating too many Non-Clustered Indexes on a heavy-OLTP table?",
    choices: [
      "Every `INSERT`, `UPDATE`, and `DELETE` becomes slower because all indexes must also be updated.",
      "It prevents `SELECT` queries from working.",
      "It converts the table into a Graph database."
    ],
    correct: 0,
    explanation: "Indexes speed up `SELECT` reads, but each write operation must update every index on that table, adding write overhead.",
    memoryTip: "OLTP = T for Transactions (fast daily reads/writes with ACID integrity)."
  },
  {
    id: 152,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which open-source relational database service on Azure supports the InnoDB storage engine and is widely used for LAMP-stack web apps (like WordPress)?",
    choices: ["Azure Database for MySQL", "Azure SQL Managed Instance", "Azure Cosmos DB for Gremlin"],
    correct: 0,
    explanation: "Azure Database for MySQL is the managed PaaS service for MySQL (LAMP stack, WordPress, e-commerce).",
    memoryTip: "Open-source MySQL/LAMP stack on Azure = Azure Database for MySQL."
  },
  {
    id: 153,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Which open-source relational database on Azure is a community-driven fork of MySQL offering drop-in compatibility?",
    choices: ["Azure Database for MariaDB", "Azure Database for PostgreSQL", "Azure SQL Database"],
    correct: 0,
    explanation: "MariaDB is a community fork of MySQL supported on Azure via Azure Database for MariaDB (note: Microsoft recommends migrating to Azure Database for MySQL Flexible Server for new deployments).",
    memoryTip: "Open-source MySQL/LAMP stack on Azure = Azure Database for MySQL."
  },
  {
    id: 154,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "multi",
    question: "Which TWO features are available in `SQL Server on Azure Virtual Machines` (IaaS) but NOT in `Azure SQL Database` (PaaS)? (Choose TWO)",
    choices: [
      "Full administrative access (RDP/SSH) to the underlying operating system",
      "Ability to install custom third-party OS software or legacy SQL Server 2012/2014 versions",
      "Serverless compute auto-pause billed per second",
      "Zero OS patching responsibility for the customer"
    ],
    correct: [0, 1],
    explanation: "IaaS VMs give full OS access and version/software control, while PaaS SQL Database handles OS patching and offers Serverless.",
    memoryTip: "Need full OS admin control or legacy SQL features? Always choose SQL Server on Azure VM (IaaS)."
  },
  {
    id: 155,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What does the SQL statement `UPDATE Employees SET Salary = Salary * 1.05 WHERE Department = 'IT';` do?",
    choices: [
      "Increases Salary by 5% only for employees in the IT department.",
      "Deletes all IT employees.",
      "Creates a new column called Salary."
    ],
    correct: 0,
    explanation: "`UPDATE ... SET ... WHERE` modifies existing rows matching the `WHERE` filter.",
    memoryTip: "Key takeaway: `UPDATE .."
  },
  {
    id: 156,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What happens if you accidentally run `DELETE FROM Customers;` WITHOUT a `WHERE` clause?",
    choices: [
      "All rows in the Customers table are deleted, while the empty table structure remains.",
      "SQL Server refuses to run it unless you use DROP.",
      "Only the first row is deleted."
    ],
    correct: 0,
    explanation: "Without a `WHERE` clause, `DELETE` removes every row in the table (the table itself still exists).",
    memoryTip: "Key takeaway: Without a `WHERE` clause, `DELETE` removes every row in the table (the table itself still exists)."
  },
  {
    id: 157,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL keyword removes duplicate rows from a `SELECT` query result?",
    choices: ["DISTINCT", "UNIQUE", "GROUP", "TOP"],
    correct: 0,
    explanation: "`SELECT DISTINCT Country FROM Customers;` returns each country only once.",
    memoryTip: "Key takeaway: `SELECT DISTINCT Country FROM Customers;` returns each country only once."
  },
  {
    id: 158,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "In Azure SQL Database, what is the difference between the 'DTU' purchasing model and the 'vCore' purchasing model?",
    choices: [
      "DTU bundles CPU, memory, and I/O into a single preconfigured unit; vCore lets you independently choose compute cores, memory, and storage, and supports Azure Hybrid Benefit.",
      "DTU is only for PostgreSQL; vCore is only for Cosmos DB.",
      "vCore does not support backups."
    ],
    correct: 0,
    explanation: "vCore provides transparent hardware sizing (cores/RAM/storage) and Azure Hybrid Benefit discounts; DTU is a blended measure.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 159,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which Azure SQL Database service tier is designed for mission-critical OLTP apps requiring the lowest latency, local SSD storage, and a read-only secondary replica included?",
    choices: ["Business Critical", "Basic", "General Purpose"],
    correct: 0,
    explanation: "Business Critical provides local NVMe SSDs, highest IOPS, Always On availability replicas, and an included read-scale-out replica.",
    memoryTip: "OLTP = T for Transactions (fast daily reads/writes with ACID integrity)."
  },
  {
    id: 160,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "You have a 60 TB relational OLTP database in Azure SQL Database that needs to scale storage far beyond the standard 4 TB limit. Which service tier should you select?",
    choices: ["Hyperscale", "Basic", "General Purpose (standard)"],
    correct: 0,
    explanation: "Azure SQL Database Hyperscale supports up to 100 TB+ of storage with rapid scale-out read replicas and near-instantaneous backups.",
    memoryTip: "OLTP = T for Transactions (fast daily reads/writes with ACID integrity)."
  },
  {
    id: 161,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL statement is used to add a new row into the `Products` table?",
    choices: ["INSERT INTO Products ...", "CREATE ROW Products ...", "ALTER TABLE Products ..."],
    correct: 0,
    explanation: "`INSERT INTO` adds new rows; `ALTER TABLE` modifies table columns/schema.",
    memoryTip: "Key takeaway: `INSERT INTO` adds new rows; `ALTER TABLE` modifies table columns/schema."
  },
  {
    id: 162,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Which SQL statement adds a new column `PhoneNumber VARCHAR(20)` to an existing `Customers` table?",
    choices: [
      "ALTER TABLE Customers ADD PhoneNumber VARCHAR(20);",
      "UPDATE Customers ADD PhoneNumber VARCHAR(20);",
      "INSERT INTO Customers COLUMN PhoneNumber;"
    ],
    correct: 0,
    explanation: "Modifying an existing table's structure (adding/dropping columns) uses the DDL command `ALTER TABLE`.",
    memoryTip: "DDL = Structure (CAD: Create, Alter, Drop) | DML = Data (SIUD: Select, Insert, Update, Delete)."
  },
  {
    id: 163,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "In SQL, which aggregate function counts the number of rows matching a query?",
    choices: ["COUNT(*)", "SUM(*)", "TOTAL(*)"],
    correct: 0,
    explanation: "`COUNT(*)` counts matching rows; `SUM(col)` adds numeric values; `AVG(col)` computes the average.",
    memoryTip: "Key takeaway: `COUNT(*)` counts matching rows; `SUM(col)` adds numeric values; `AVG(col)` computes the average."
  },
  {
    id: 164,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "In PostgreSQL on Azure, what is the `JSONB` data type used for?",
    choices: [
      "Storing semi-structured JSON documents in a decomposed binary format that supports indexing and fast queries inside a relational table.",
      "Compressing MP4 video files.",
      "Replacing Primary Keys."
    ],
    correct: 0,
    explanation: "PostgreSQL's JSONB stores binary JSON with GIN indexing support, bridging relational and document capabilities.",
    memoryTip: "JSON = Semi-structured, human-readable text with flexible nested attributes."
  },
  {
    id: 165,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service lets you use SQL Server Integration Services (SSIS), SQL Server Reporting Services (SSRS), and SQL Server Analysis Services (SSAS) on the same machine as your SQL Server?",
    choices: ["SQL Server on Azure Virtual Machines", "Azure SQL Database", "Azure Database for MySQL"],
    correct: 0,
    explanation: "Full legacy BI stack (SSRS/SSAS/SSIS) on the same OS requires SQL Server on Azure VM (IaaS).",
    memoryTip: "Need full OS admin control or legacy SQL features? Always choose SQL Server on Azure VM (IaaS)."
  },
  {
    id: 166,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is the key difference between `Azure SQL Managed Instance` and `Azure SQL Database` regarding networking?",
    choices: [
      "Azure SQL Managed Instance is deployed directly inside an Azure Virtual Network (VNet) subnet by default with private IP isolation.",
      "Azure SQL Database cannot use Private Endpoints.",
      "Managed Instance has no firewall."
    ],
    correct: 0,
    explanation: "Managed Instance lives inside a dedicated VNet subnet natively, making private hybrid connectivity via ExpressRoute/VPN seamless.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 167,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What does `NULL` represent in a relational database column?",
    choices: ["An unknown or missing value (NOT zero and NOT an empty string).", "The number 0.", "A syntax error."],
    correct: 0,
    explanation: "NULL means 'no value / unknown'. To test for it in SQL, you must use `IS NULL` (not `= NULL`).",
    memoryTip: "Key takeaway: NULL means 'no value / unknown'"
  },
  {
    id: 168,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Which SQL clause is used to check if a column has a missing value?",
    choices: ["WHERE Email IS NULL", "WHERE Email = NULL", "WHERE Email == ''"],
    correct: 0,
    explanation: "In SQL three-valued logic, `= NULL` evaluates to UNKNOWN; you must write `IS NULL` or `IS NOT NULL`.",
    memoryTip: "Key takeaway: In SQL three-valued logic, `= NULL` evaluates to UNKNOWN; you must write `IS NULL` or `IS NOT NULL`."
  },
  {
    id: 169,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What is a 'Scalar Function' vs an 'Aggregate Function' in SQL?",
    choices: [
      "A scalar function operates on a single value and returns one value per row (e.g., `UPPER(Name)`); an aggregate function combines multiple rows into one summary value (e.g., `SUM(Price)`).",
      "Scalar functions delete rows; aggregate functions create tables.",
      "They are identical."
    ],
    correct: 0,
    explanation: "Scalar = 1 row in, 1 value out (`UPPER`, `LEN`, `ROUND`). Aggregate = many rows in, 1 value out (`SUM`, `AVG`, `MIN`, `MAX`, `COUNT`).",
    memoryTip: "Key takeaway: Scalar = 1 row in, 1 value out (`UPPER`, `LEN`, `ROUND`)"
  },
  {
    id: 170,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "In Azure Database for PostgreSQL - Flexible Server, what deployment option provides automatic failover to a standby replica in a different Availability Zone?",
    choices: ["Zone-redundant High Availability", "LRS backup only", "Manual CSV export"],
    correct: 0,
    explanation: "PostgreSQL Flexible Server supports Zone-redundant HA with a synchronous standby in another Availability Zone.",
    memoryTip: "Open-source PostgreSQL on Azure = Azure Database for PostgreSQL (or Cosmos DB for PostgreSQL for sharding)."
  },
  {
    id: 171,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which T-SQL dialect is used by Azure SQL Database and Azure SQL Managed Instance?",
    choices: ["Transact-SQL (T-SQL)", "PL/pgSQL", "CQL"],
    correct: 0,
    explanation: "Microsoft SQL Server and Azure SQL use T-SQL (Transact-SQL). PostgreSQL uses PL/pgSQL; Cassandra uses CQL.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 172,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "multi",
    question: "Which TWO statements about `Azure SQL Database` Serverless are TRUE? (Choose TWO)",
    choices: [
      "Compute is billed per second based on vCores actually used.",
      "It can automatically pause during inactive periods so you only pay for storage.",
      "It is available for Azure SQL Managed Instance.",
      "It requires manual VM restarts to scale CPU."
    ],
    correct: [0, 1],
    explanation: "Serverless (only in Azure SQL Database) auto-scales compute, bills per second, and auto-pauses when idle.",
    memoryTip: "Variable traffic + auto-pause when idle = Azure SQL Database Serverless."
  },
  {
    id: 173,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL keyword limits the number of rows returned in T-SQL (Azure SQL)?",
    choices: ["SELECT TOP 10 ...", "SELECT FIRST 10 ...", "SELECT MAXROWS 10 ..."],
    correct: 0,
    explanation: "T-SQL uses `SELECT TOP (10)` (while PostgreSQL/MySQL use `LIMIT 10`).",
    memoryTip: "Open-source PostgreSQL on Azure = Azure Database for PostgreSQL (or Cosmos DB for PostgreSQL for sharding)."
  },
  {
    id: 174,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What does `LEFT OUTER JOIN` (or `LEFT JOIN`) return if a customer in the left table has ZERO orders in the right table?",
    choices: [
      "The customer row is still returned, with `NULL` values for all columns from the Orders table.",
      "The customer row is excluded.",
      "The query throws an error."
    ],
    correct: 0,
    explanation: "LEFT JOIN preserves every row from the left table and fills unmatched right-table columns with NULL.",
    memoryTip: "Key takeaway: LEFT JOIN preserves every row from the left table and fills unmatched right-table columns with NULL."
  },
  {
    id: 175,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What is a 'Database Trigger'?",
    choices: [
      "A special stored program that automatically executes in response to a specific table event (like INSERT, UPDATE, or DELETE).",
      "A manual button in Azure Portal.",
      "A Power BI filter."
    ],
    correct: 0,
    explanation: "Triggers fire automatically when data is modified (e.g., writing an audit log whenever a Salary is updated).",
    memoryTip: "Key takeaway: Triggers fire automatically when data is modified (e.g., writing an audit log whenever a Salary is updated)."
  },
  {
    id: 176,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Which constraint ensures that a `Price` column in a `Products` table can never be negative (`Price >= 0`)?",
    choices: ["CHECK constraint", "FOREIGN KEY constraint", "DEFAULT constraint"],
    correct: 0,
    explanation: "A `CHECK` constraint enforces a boolean rule on column values (`CHECK (Price >= 0)`).",
    memoryTip: "Key takeaway: A `CHECK` constraint enforces a boolean rule on column values (`CHECK (Price >= 0)`)."
  },
  {
    id: 177,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What is the purpose of a `UNIQUE` constraint on an `Email` column?",
    choices: [
      "Ensures no two rows can have the same email address.",
      "Deletes the Email column.",
      "Encrypts the Email column."
    ],
    correct: 0,
    explanation: "UNIQUE prevents duplicate values in a non-primary-key column.",
    memoryTip: "Key takeaway: UNIQUE prevents duplicate values in a non-primary-key column."
  },
  {
    id: 178,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "You want to migrate a 10 TB on-premises SQL Server 2019 database to Azure with near-zero downtime and minimal app changes, and you use SQL Server Agent jobs. Which target is best?",
    choices: ["Azure SQL Managed Instance", "Azure SQL Database (Basic)", "Azure Table Storage"],
    correct: 0,
    explanation: "SQL Server Agent jobs are an instance-level feature supported in Azure SQL Managed Instance (and SQL VM), not in single Azure SQL Database.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 179,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service helps you assess compatibility and migrate on-premises SQL Server, MySQL, or PostgreSQL databases to Azure?",
    choices: ["Azure Database Migration Service (DMS)", "Azure Stream Analytics", "Power BI Service"],
    correct: 0,
    explanation: "Azure Database Migration Service automates assessment and online/offline migration to Azure SQL and OSS databases.",
    memoryTip: "Open-source PostgreSQL on Azure = Azure Database for PostgreSQL (or Cosmos DB for PostgreSQL for sharding)."
  },
  {
    id: 180,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What does `SELECT Department, AVG(Salary) FROM Employees GROUP BY Department;` return?",
    choices: [
      "One row per department showing the average salary for that department.",
      "Every individual employee's salary.",
      "The total count of departments only."
    ],
    correct: 0,
    explanation: "`GROUP BY Department` collapses rows with the same Department and computes `AVG(Salary)` for each group.",
    memoryTip: "Key takeaway: `GROUP BY Department` collapses rows with the same Department and computes `AVG(Salary)` for each group."
  },
  {
    id: 181,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What is 'Automatic Tuning' in Azure SQL Database?",
    choices: [
      "AI-driven monitoring that automatically creates helpful indexes, drops unused ones, and fixes regressed query plans.",
      "Automatically converting SQL into Python.",
      "Automatically deleting old rows."
    ],
    correct: 0,
    explanation: "Azure SQL Database Automatic Tuning continuously monitors query performance and can auto-create/drop indexes and force good query plans.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 182,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Why would a company choose `SQL Server on Azure Virtual Machines` over `Azure SQL Managed Instance`?",
    choices: [
      "They need a specific older SQL Server version (e.g., 2014) or OS-level COM/CLR/file-system access not allowed in PaaS.",
      "They want Microsoft to handle all OS patching.",
      "They want Serverless auto-pause."
    ],
    correct: 0,
    explanation: "Legacy OS dependencies, specific SQL Server versions, or full OS admin control require SQL Server on Azure VM.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 183,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL wildcard with `LIKE` matches zero or more characters in T-SQL (e.g., all names starting with 'M')?",
    choices: ["WHERE Name LIKE 'M%'", "WHERE Name LIKE 'M*'", "WHERE Name = 'M?'"],
    correct: 0,
    explanation: "In SQL `LIKE`, `%` matches zero or more characters, and `_` matches exactly one character.",
    memoryTip: "Key takeaway: In SQL `LIKE`, `%` matches zero or more characters, and `_` matches exactly one character."
  },
  {
    id: 184,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is a 'Many-to-Many' relationship in a relational database (e.g., Students and Courses), and how is it implemented?",
    choices: [
      "Implemented using a third 'junction/bridge' table (e.g., Enrollments) containing Foreign Keys to both Students and Courses.",
      "Implemented by putting 50 CourseID columns in the Students table.",
      "Relational databases cannot represent Many-to-Many relationships."
    ],
    correct: 0,
    explanation: "A junction/associative table breaks a Many-to-Many relationship into two One-to-Many relationships.",
    memoryTip: "Key takeaway: A junction/associative table breaks a Many-to-Many relationship into two One-to-Many relationships."
  },
  {
    id: 185,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL keyword combines rows from two `SELECT` queries with the same columns and removes duplicates?",
    choices: ["UNION", "JOIN", "GROUP BY"],
    correct: 0,
    explanation: "`UNION` stacks result sets vertically and removes duplicates (`UNION ALL` keeps duplicates). `JOIN` combines columns horizontally.",
    memoryTip: "Key takeaway: `UNION` stacks result sets vertically and removes duplicates (`UNION ALL` keeps duplicates)"
  },
  {
    id: 186,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is the difference between `UNION` and `UNION ALL`?",
    choices: [
      "`UNION` removes duplicate rows (slower); `UNION ALL` keeps all rows including duplicates (faster).",
      "`UNION ALL` deletes the tables.",
      "There is no difference."
    ],
    correct: 0,
    explanation: "`UNION` performs an implicit DISTINCT sort to remove duplicates; `UNION ALL` skips deduplication.",
    memoryTip: "Key takeaway: `UNION` performs an implicit DISTINCT sort to remove duplicates; `UNION ALL` skips deduplication."
  },
  {
    id: 187,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which feature of Azure SQL Database provides read-only replicas to offload heavy reporting queries from the primary read-write database?",
    choices: ["Read Scale-Out", "Always Encrypted", "Dynamic Data Masking"],
    correct: 0,
    explanation: "Read Scale-Out (included in Premium/Business Critical/Hyperscale) routes `ApplicationIntent=ReadOnly` connections to a read replica.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 188,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is 'Transparent Data Encryption (TDE)' in Azure SQL?",
    choices: [
      "Automatic encryption of data files and backups at rest without requiring any application code changes.",
      "Encrypting only column names.",
      "Compressing Parquet files."
    ],
    correct: 0,
    explanation: "TDE is enabled by default on Azure SQL Database and Managed Instance, encrypting storage and backups transparently at rest.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 189,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which command permanently removes an entire table and all of its data and indexes from a database?",
    choices: ["DROP TABLE Orders;", "DELETE FROM Orders;", "TRUNCATE TABLE Orders;"],
    correct: 0,
    explanation: "`DROP TABLE` removes both the data and the table definition itself.",
    memoryTip: "Key takeaway: `DROP TABLE` removes both the data and the table definition itself."
  },
  {
    id: 190,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "In Azure Hybrid Benefit for SQL Server, what cost advantage can an organization get?",
    choices: [
      "Apply existing on-premises SQL Server licenses with Software Assurance to reduce Azure SQL / SQL VM costs significantly.",
      "Get free Azure Blob Storage forever.",
      "Skip Microsoft Entra ID login."
    ],
    correct: 0,
    explanation: "Azure Hybrid Benefit lets customers reuse existing SQL Server licenses on Azure SQL Database (vCore), Managed Instance, and SQL VMs.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 191,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL statement creates a new table named `Customers`?",
    choices: ["CREATE TABLE Customers (...);", "INSERT TABLE Customers (...);", "MAKE TABLE Customers (...);"],
    correct: 0,
    explanation: "`CREATE TABLE` is the standard DDL statement to define a new table.",
    memoryTip: "DDL = Structure (CAD: Create, Alter, Drop) | DML = Data (SIUD: Select, Insert, Update, Delete)."
  },
  {
    id: 192,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Why is `Azure Database for PostgreSQL - Flexible Server` preferred over the legacy Single Server?",
    choices: [
      "It offers zone-redundant HA, custom maintenance windows, stop/start capability to save costs, and better performance tuning.",
      "Single Server supports more Availability Zones.",
      "Flexible Server does not support SQL."
    ],
    correct: 0,
    explanation: "Flexible Server is the modern PaaS architecture for PostgreSQL and MySQL on Azure, with stop/start, zone HA, and fine-grained parameters.",
    memoryTip: "Open-source PostgreSQL on Azure = Azure Database for PostgreSQL (or Cosmos DB for PostgreSQL for sharding)."
  },
  {
    id: 193,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What does a `DEFAULT` constraint do on a column like `CreatedDate`?",
    choices: [
      "Automatically supplies a specified value (e.g., `GETDATE()`) if no value is provided during `INSERT`.",
      "Prevents any rows from being inserted.",
      "Deletes old rows."
    ],
    correct: 0,
    explanation: "A DEFAULT constraint populates a fallback value when an `INSERT` omits that column.",
    memoryTip: "Key takeaway: A DEFAULT constraint populates a fallback value when an `INSERT` omits that column."
  },
  {
    id: 194,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "multi",
    question: "Which TWO features are shared by BOTH Azure SQL Database and Azure SQL Managed Instance? (Choose TWO)",
    choices: [
      "Automated backups and Point-in-Time Restore",
      "Microsoft Entra ID authentication and Transparent Data Encryption (TDE)",
      "Full RDP access to Windows Server OS",
      "Serverless auto-pause"
    ],
    correct: [0, 1],
    explanation: "Both PaaS offerings include automated backups/PITR, Entra ID auth, and TDE. RDP is VM-only; Serverless auto-pause is Azure SQL Database-only.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 195,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL clause sorts query results in ascending or descending order?",
    choices: ["ORDER BY", "GROUP BY", "SORT WITH"],
    correct: 0,
    explanation: "`ORDER BY col ASC|DESC` sorts output rows (`ASC` is default).",
    memoryTip: "Key takeaway: `ORDER BY col ASC|DESC` sorts output rows (`ASC` is default)."
  },
  {
    id: 196,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is an `Indexed View` (Materialized View) in SQL Server?",
    choices: [
      "A view with a unique clustered index whose result set is physically stored on disk for ultra-fast analytical reads.",
      "A view that cannot be queried.",
      "A view stored in Azure Files."
    ],
    correct: 0,
    explanation: "Unlike a standard virtual view, an Indexed/Materialized View persists the precomputed results on disk.",
    memoryTip: "Key takeaway: Unlike a standard virtual view, an Indexed/Materialized View persists the precomputed results on disk."
  },
  {
    id: 197,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What is a 'Schema' in a relational database?",
    choices: [
      "A logical container/namespace that groups related tables, views, and procedures (e.g., `Sales.Orders`, `HR.Employees`).",
      "A physical hard drive.",
      "A network cable."
    ],
    correct: 0,
    explanation: "Schemas organize database objects logically and simplify permission management.",
    memoryTip: "Key takeaway: Schemas organize database objects logically and simplify permission management."
  },
  {
    id: 198,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "In Azure SQL Database, you want to restrict a database so it is ONLY accessible from your company's Virtual Network without any public internet IP. Which feature should you enable?",
    choices: ["Azure Private Endpoint (Private Link) + Disable Public Network Access", "TDE", "Elastic Pool"],
    correct: 0,
    explanation: "Private Endpoint assigns a private IP inside your VNet and blocks public internet access.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 199,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL function returns the highest value in a numeric column?",
    choices: ["MAX()", "TOP()", "HIGH()"],
    correct: 0,
    explanation: "`MAX(column)` returns the maximum value; `MIN(column)` returns the minimum.",
    memoryTip: "Key takeaway: `MAX(column)` returns the maximum value; `MIN(column)` returns the minimum."
  },
  {
    id: 200,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What does `SELECT Name FROM Products WHERE CategoryID IN (1, 3, 5);` do?",
    choices: [
      "Returns Names of products whose CategoryID is 1, 3, or 5.",
      "Returns only products with CategoryID between 1 and 5 (including 2 and 4).",
      "Updates CategoryID to 1, 3, and 5."
    ],
    correct: 0,
    explanation: "`IN (1, 3, 5)` matches any value in that exact list (unlike `BETWEEN 1 AND 5` which includes 2 and 4).",
    memoryTip: "Key takeaway: `IN (1, 3, 5)` matches any value in that exact list (unlike `BETWEEN 1 AND 5` which includes 2 and 4)."
  },
  {
    id: 201,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which Azure SQL option is deployed as an IaaS Virtual Machine?",
    choices: ["SQL Server on Azure Virtual Machines", "Azure SQL Database", "Azure SQL Managed Instance"],
    correct: 0,
    explanation: "SQL Server on Azure VMs is IaaS; Azure SQL Database and Managed Instance are PaaS.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 202,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "You need to run a SQL query that returns the total sales per country, but ONLY for countries with total sales over $100,000. Which query is correct?",
    choices: [
      "SELECT Country, SUM(Sales) FROM Orders GROUP BY Country HAVING SUM(Sales) > 100000;",
      "SELECT Country, SUM(Sales) FROM Orders WHERE SUM(Sales) > 100000 GROUP BY Country;",
      "SELECT Country, SUM(Sales) FROM Orders ORDER BY SUM(Sales) > 100000;"
    ],
    correct: 0,
    explanation: "Aggregate functions like `SUM(Sales)` cannot be used in a `WHERE` clause; they must be filtered in `HAVING` after `GROUP BY`.",
    memoryTip: "WHERE filters rows BEFORE GROUP BY; HAVING filters aggregated groups AFTER GROUP BY."
  },
  {
    id: 203,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL statement revokes a user's `SELECT` permission on a table?",
    choices: ["REVOKE SELECT ON Orders FROM UserA;", "DROP SELECT ON Orders;", "DELETE PERMISSION UserA;"],
    correct: 0,
    explanation: "`REVOKE` removes a previously granted permission.",
    memoryTip: "DCL = Control permissions (GRANT, REVOKE, DENY — DENY always overrides GRANT)."
  },
  {
    id: 204,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is the difference between `REVOKE` and `DENY` in SQL Server DCL?",
    choices: [
      "`REVOKE` removes an explicit permission (user might still inherit access via a group); `DENY` explicitly blocks access even if a group grants it.",
      "`DENY` deletes the user account.",
      "They are identical."
    ],
    correct: 0,
    explanation: "In SQL Server, `DENY` always wins over `GRANT` (even via role membership), whereas `REVOKE` simply removes a grant/deny.",
    memoryTip: "DCL = Control permissions (GRANT, REVOKE, DENY — DENY always overrides GRANT)."
  },
  {
    id: 205,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which data type in SQL Server stores Unicode text (supporting German umlauts, Bosnian č/ć/š/ž, Arabic, etc.)?",
    choices: ["NVARCHAR", "INT", "BIT"],
    correct: 0,
    explanation: "`NVARCHAR` / `NCHAR` store Unicode characters (2 bytes per char); `VARCHAR` is non-Unicode.",
    memoryTip: "Key takeaway: `NVARCHAR` / `NCHAR` store Unicode characters (2 bytes per char); `VARCHAR` is non-Unicode."
  },
  {
    id: 206,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is 'PaaS' responsibility in Azure SQL Database?",
    choices: [
      "Microsoft manages hardware, OS, SQL engine patching, and automated backups; you manage your schemas, data, indexes, and access policies.",
      "You must patch Windows Server every month.",
      "Microsoft writes your application's SQL queries."
    ],
    correct: 0,
    explanation: "In PaaS, Microsoft handles infrastructure, OS, and DBMS patching; the customer owns data, schema, tuning, and security configuration.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 207,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service is a globally distributed PostgreSQL offering built on Citus?",
    choices: ["Azure Cosmos DB for PostgreSQL", "Azure SQL Database", "Azure Table Storage"],
    correct: 0,
    explanation: "Azure Cosmos DB for PostgreSQL provides horizontal sharding and global distribution for PostgreSQL.",
    memoryTip: "Open-source PostgreSQL on Azure = Azure Database for PostgreSQL (or Cosmos DB for PostgreSQL for sharding)."
  },
  {
    id: 208,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Which statement about `Non-Clustered Indexes` is TRUE?",
    choices: [
      "A table can have multiple non-clustered indexes; each stores a sorted copy of the indexed key columns plus a pointer to the actual data row.",
      "A table can only have one non-clustered index.",
      "Non-clustered indexes physically reorder the table's rows."
    ],
    correct: 0,
    explanation: "Non-clustered indexes are separate lookup structures (like a book's index at the back) pointing to data rows; you can have many per table.",
    memoryTip: "Clustered = physical sort order of the table (only 1 per table!); Non-clustered = separate lookup index (many allowed)."
  },
  {
    id: 209,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What does `SELECT COUNT(DISTINCT CustomerID) FROM Orders;` calculate?",
    choices: [
      "The number of unique customers who placed at least one order.",
      "The total number of orders.",
      "The sum of all CustomerIDs."
    ],
    correct: 0,
    explanation: "`COUNT(DISTINCT col)` counts unique non-null values.",
    memoryTip: "Key takeaway: `COUNT(DISTINCT col)` counts unique non-null values."
  },
  {
    id: 210,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "A company has 5 small departmental databases on-premises that use cross-database joins and SQL Server Agent, and wants to move to PaaS with minimal refactoring. Which service?",
    choices: ["Azure SQL Managed Instance", "Azure SQL Database (Single)", "Azure Files"],
    correct: 0,
    explanation: "Cross-database queries + SQL Agent + PaaS = Azure SQL Managed Instance.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 211,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL keyword is used to assign a temporary readable name to a column or table in a query (e.g., `SUM(Price) AS TotalRevenue`)?",
    choices: ["AS (Alias)", "NAME", "RENAME"],
    correct: 0,
    explanation: "`AS` defines a column or table alias in SQL.",
    memoryTip: "Key takeaway: `AS` defines a column or table alias in SQL."
  },
  {
    id: 212,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is 'Long-Term Retention (LTR)' in Azure SQL Database?",
    choices: [
      "Storing automated SQL backups in Azure Blob Storage for up to 10 years for regulatory compliance.",
      "Keeping RAM cached for 10 years.",
      "Disabling transaction logs."
    ],
    correct: 0,
    explanation: "LTR extends backup retention beyond the standard 35-day PITR window up to 10 years.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 213,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which open-source database on Azure is famous for advanced geospatial support via the `PostGIS` extension?",
    choices: ["Azure Database for PostgreSQL", "Azure Database for MySQL", "Azure Table Storage"],
    correct: 0,
    explanation: "PostgreSQL supports the PostGIS extension for rich geospatial queries.",
    memoryTip: "Open-source PostgreSQL on Azure = Azure Database for PostgreSQL (or Cosmos DB for PostgreSQL for sharding)."
  },
  {
    id: 214,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "In T-SQL, what does `BEGIN TRANSACTION ... COMMIT` vs `ROLLBACK` do?",
    choices: [
      "`COMMIT` permanently saves all changes in the transaction; `ROLLBACK` undoes all changes since `BEGIN TRANSACTION`.",
      "`ROLLBACK` deletes the database.",
      "`COMMIT` creates a new table."
    ],
    correct: 0,
    explanation: "Explicit transactions ensure Atomicity: either every statement succeeds and is committed, or all are rolled back.",
    memoryTip: "Key takeaway: Explicit transactions ensure Atomicity: either every statement succeeds and is committed, or all are rolled back."
  },
  {
    id: 215,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which Azure SQL Database deployment option is best for a single isolated database with dedicated resources?",
    choices: ["Single Database", "Elastic Pool", "SQL VM"],
    correct: 0,
    explanation: "Single Database gives one database its own dedicated compute/storage allocation.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 216,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is 'Azure SQL Edge'?",
    choices: [
      "A small-footprint containerized SQL engine optimized for IoT gateways and edge devices (ARM64/x64) with built-in streaming.",
      "A Power BI browser extension.",
      "A replacement for OneLake."
    ],
    correct: 0,
    explanation: "Azure SQL Edge runs in Docker containers on IoT edge devices, even when disconnected from the cloud.",
    memoryTip: "Key takeaway: Azure SQL Edge runs in Docker containers on IoT edge devices, even when disconnected from the cloud."
  },
  {
    id: 217,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL operator checks whether a value falls within an inclusive range (e.g., `Price BETWEEN 10 AND 50`)?",
    choices: ["BETWEEN", "IN", "LIKE"],
    correct: 0,
    explanation: "`BETWEEN 10 AND 50` is inclusive (10 <= Price <= 50).",
    memoryTip: "Key takeaway: `BETWEEN 10 AND 50` is inclusive (10 <= Price <= 50)."
  },
  {
    id: 218,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "multi",
    question: "Which TWO statements about Normalization vs. Denormalization are TRUE? (Choose TWO)",
    choices: [
      "Normalization minimizes duplicate data and is ideal for OLTP write-heavy workloads.",
      "Denormalization intentionally introduces controlled redundancy to reduce joins and speed up OLAP read queries.",
      "Denormalization is mandatory for 3NF compliance.",
      "Normalization makes `INSERT` operations slower because there are fewer tables."
    ],
    correct: [0, 1],
    explanation: "OLTP normalizes (3NF) to protect write integrity; OLAP denormalizes (Star Schema) to speed up analytical reads.",
    memoryTip: "OLTP = Transactions (checkout/orders, normalized); OLAP = Analytics (trends/reports, Star Schema)."
  },
  {
    id: 219,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL statement is used to remove a view named `vw_ActiveUsers`?",
    choices: ["DROP VIEW vw_ActiveUsers;", "DELETE VIEW vw_ActiveUsers;", "TRUNCATE VIEW vw_ActiveUsers;"],
    correct: 0,
    explanation: "Removing any schema object (table, view, index, procedure) uses `DROP <OBJECT_TYPE>`.",
    memoryTip: "Key takeaway: Removing any schema object (table, view, index, procedure) uses `DROP <OBJECT_TYPE>`."
  },
  {
    id: 220,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "You want to query an Azure SQL Database from a web app hosted in Azure App Service. Which authentication method is Microsoft's recommended best practice?",
    choices: [
      "Microsoft Entra ID Managed Identity (passwordless authentication)",
      "Hardcoding the `sa` SQL password in `appsettings.json`",
      "Disabling all firewalls and allowing `0.0.0.0/0`"
    ],
    correct: 0,
    explanation: "Passwordless authentication via Microsoft Entra ID Managed Identity eliminates stored credentials.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 221,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "In Azure SQL Database, what is 'Server-level firewall'?",
    choices: [
      "Rules defining which IP addresses are allowed to connect to the logical Azure SQL server.",
      "A Windows Defender antivirus scan.",
      "A Power BI theme."
    ],
    correct: 0,
    explanation: "Azure SQL server firewall rules allowlist specific client IP ranges or Azure services.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 222,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is 'Row-Level Security (RLS)' in Azure SQL Database?",
    choices: [
      "A database-engine feature that restricts which rows a user can read or modify based on their identity/role (e.g., doctors only see their own patients).",
      "Encrypting the hard disk.",
      "Deleting rows older than 30 days."
    ],
    correct: 0,
    explanation: "RLS applies a security predicate function inside the database engine so every query automatically filters rows per user.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 223,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL keyword combines two conditions where BOTH must be true?",
    choices: ["AND", "OR", "NOT"],
    correct: 0,
    explanation: "`AND` requires both conditions to be true; `OR` requires at least one.",
    memoryTip: "Key takeaway: `AND` requires both conditions to be true; `OR` requires at least one."
  },
  {
    id: 224,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "In `Azure SQL Database`, what is a 'Logical Server'?",
    choices: [
      "An administrative container for databases that manages logins, firewall rules, auditing, and Entra ID admin, without billing you for an OS/VM.",
      "A physical Windows Server you can RDP into.",
      "A Kubernetes cluster."
    ],
    correct: 0,
    explanation: "The logical server in Azure SQL is a management/security boundary—you pay for the databases inside it, not the logical server itself.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 225,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL statement modifies an existing row's values in a table?",
    choices: ["UPDATE", "ALTER", "CREATE"],
    correct: 0,
    explanation: "`UPDATE` (DML) modifies row data; `ALTER` (DDL) modifies table structure.",
    memoryTip: "DDL = Structure (CAD: Create, Alter, Drop) | DML = Data (SIUD: Select, Insert, Update, Delete)."
  },
  // Adding 25 more high-value Relational questions to reach 125 total in this bank (IDs 226..250)
  {
    id: 226,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Which SQL statement would you use to give `ReadOnlyRole` permission to query `Sales.Invoices`?",
    choices: [
      "GRANT SELECT ON Sales.Invoices TO ReadOnlyRole;",
      "ALLOW SELECT ON Sales.Invoices FOR ReadOnlyRole;",
      "CREATE SELECT ON Sales.Invoices TO ReadOnlyRole;"
    ],
    correct: 0,
    explanation: "`GRANT <permission> ON <object> TO <principal>;` is standard DCL syntax.",
    memoryTip: "DCL = Control permissions (GRANT, REVOKE, DENY — DENY always overrides GRANT)."
  },
  {
    id: 227,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "What is an `Auto-Increment` / `IDENTITY` column in SQL?",
    choices: [
      "A numeric column that automatically generates the next sequential number whenever a new row is inserted.",
      "A column that automatically deletes old rows.",
      "A column that stores JSON."
    ],
    correct: 0,
    explanation: "`IDENTITY(1,1)` in SQL Server (or `SERIAL` in PostgreSQL, `AUTO_INCREMENT` in MySQL) auto-generates surrogate primary key IDs.",
    memoryTip: "Open-source PostgreSQL on Azure = Azure Database for PostgreSQL (or Cosmos DB for PostgreSQL for sharding)."
  },
  {
    id: 228,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What does `SELECT COALESCE(MobilePhone, HomePhone, 'No Phone') FROM Contacts;` return?",
    choices: [
      "The first non-NULL value from MobilePhone, HomePhone, or the fallback string 'No Phone'.",
      "Concatenates all three values together.",
      "Throws an error if MobilePhone is NULL."
    ],
    correct: 0,
    explanation: "`COALESCE()` returns the first non-NULL expression in its argument list.",
    memoryTip: "Key takeaway: `COALESCE()` returns the first non-NULL expression in its argument list."
  },
  {
    id: 229,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service is a PaaS relational database for PostgreSQL?",
    choices: ["Azure Database for PostgreSQL", "Azure SQL Database", "Azure Cosmos DB for Table"],
    correct: 0,
    explanation: "Azure Database for PostgreSQL is the managed PaaS PostgreSQL service.",
    memoryTip: "Open-source PostgreSQL on Azure = Azure Database for PostgreSQL (or Cosmos DB for PostgreSQL for sharding)."
  },
  {
    id: 230,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Why does `Azure SQL Database` use a 'Gateway' architecture for incoming connections?",
    choices: [
      "Clients connect to a gateway that routes traffic to the backend database node, or redirects directly after auth (Redirect policy) for lower latency.",
      "Because SQL Database has no IP address.",
      "To convert SQL into Gremlin."
    ],
    correct: 0,
    explanation: "Redirect connection policy is recommended for Azure SQL DB so clients talk directly to the node hosting the DB after initial gateway handshake.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 231,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "In a relational table, can a Primary Key column contain `NULL`?",
    choices: ["No, never.", "Yes, up to one NULL.", "Yes, unlimited NULLs."],
    correct: 0,
    explanation: "Primary Keys must be both UNIQUE and NOT NULL.",
    memoryTip: "Key takeaway: Primary Keys must be both UNIQUE and NOT NULL."
  },
  {
    id: 232,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is the difference between a `Primary Key` and a `Unique Key` constraint in SQL Server?",
    choices: [
      "A table can have only ONE Primary Key (no NULLs allowed); a table can have MULTIPLE Unique constraints (each allows one NULL).",
      "Unique Keys allow unlimited duplicates.",
      "Primary Keys are only for strings."
    ],
    correct: 0,
    explanation: "Only one Primary Key per table (NOT NULL); multiple Unique constraints allowed.",
    memoryTip: "Key takeaway: Only one Primary Key per table (NOT NULL); multiple Unique constraints allowed."
  },
  {
    id: 233,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL statement creates an index on `Customers(LastName)` to speed up searches?",
    choices: [
      "CREATE INDEX IX_Customers_LastName ON Customers(LastName);",
      "INSERT INDEX ON Customers(LastName);",
      "ALTER INDEX Customers(LastName);"
    ],
    correct: 0,
    explanation: "`CREATE INDEX` is the DDL command to create an index.",
    memoryTip: "DDL = Structure (CAD: Create, Alter, Drop) | DML = Data (SIUD: Select, Insert, Update, Delete)."
  },
  {
    id: 234,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What does `SELECT * FROM Orders ORDER BY OrderDate DESC OFFSET 10 ROWS FETCH NEXT 10 ROWS ONLY;` do?",
    choices: [
      "Implements pagination by skipping the 10 newest orders and returning orders 11 through 20.",
      "Deletes the first 10 orders.",
      "Returns all orders in random order."
    ],
    correct: 0,
    explanation: "`OFFSET ... FETCH NEXT` is the standard T-SQL pagination syntax.",
    memoryTip: "Key takeaway: `OFFSET .."
  },
  {
    id: 235,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which Azure SQL offering is best if you want Microsoft to manage OS/patching, AND you need Service Broker and CLR assemblies?",
    choices: ["Azure SQL Managed Instance", "Azure SQL Database", "Azure Table Storage"],
    correct: 0,
    explanation: "Service Broker, CLR, Linked Servers, and SQL Agent with PaaS management = Azure SQL Managed Instance.",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 236,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Which statement about `Azure SQL Database` vs `SQL Server on Azure VM` backup responsibility is TRUE?",
    choices: [
      "In Azure SQL Database, Microsoft takes automated backups automatically; on SQL Server on Azure VM, the customer is responsible for configuring backups (via Azure Backup or SQL IaaS Agent).",
      "Neither supports backups.",
      "SQL Server on Azure VM automatically configures 35-day PITR without user setup."
    ],
    correct: 0,
    explanation: "PaaS = automated backups out of the box. IaaS VM = customer responsibility (though the SQL IaaS extension helps).",
    memoryTip: "Need full OS admin control or legacy SQL features? Always choose SQL Server on Azure VM (IaaS)."
  },
  {
    id: 237,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL command is used to insert multiple rows or update existing rows in a single atomic statement?",
    choices: ["MERGE", "TRUNCATE", "REVOKE"],
    correct: 0,
    explanation: "`MERGE` performs INSERT, UPDATE, or DELETE in one statement based on whether rows match a target table.",
    memoryTip: "Key takeaway: `MERGE` performs INSERT, UPDATE, or DELETE in one statement based on whether rows match a target table."
  },
  {
    id: 238,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is 'Ledger' in Azure SQL Database?",
    choices: [
      "A cryptographic, tamper-evident feature (blockchain-like hash chain) that proves historical data in SQL tables has not been altered.",
      "A Power BI bar chart.",
      "A CSV import wizard."
    ],
    correct: 0,
    explanation: "Azure SQL Database Ledger provides cryptographic tamper-evidence for audit/compliance tables.",
    memoryTip: "New cloud app + zero OS maintenance + built-in HA = Azure SQL Database (PaaS)."
  },
  {
    id: 239,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL clause filters rows based on a condition?",
    choices: ["WHERE", "ORDER BY", "FROM"],
    correct: 0,
    explanation: "`WHERE` filters rows matching the specified predicate.",
    memoryTip: "Key takeaway: `WHERE` filters rows matching the specified predicate."
  },
  {
    id: 240,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is the execution order of a SQL `SELECT` query (logical query processing)?",
    choices: [
      "FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY",
      "SELECT -> FROM -> WHERE -> ORDER BY -> GROUP BY",
      "ORDER BY -> SELECT -> FROM -> WHERE"
    ],
    correct: 0,
    explanation: "SQL first resolves `FROM`/`JOIN`, filters rows (`WHERE`), groups (`GROUP BY`), filters groups (`HAVING`), projects columns (`SELECT`), and finally sorts (`ORDER BY`).",
    memoryTip: "WHERE filters rows BEFORE GROUP BY; HAVING filters aggregated groups AFTER GROUP BY."
  },
  {
    id: 241,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which tool is a cross-platform (Windows, macOS, Linux) lightweight GUI for querying Azure SQL, PostgreSQL, and MySQL?",
    choices: ["Azure Data Studio / VS Code MSSQL", "Microsoft Paint", "Azure Bastion"],
    correct: 0,
    explanation: "Azure Data Studio (and VS Code SQL extensions) runs on Windows, macOS, and Linux, unlike Windows-only SSMS.",
    memoryTip: "Open-source PostgreSQL on Azure = Azure Database for PostgreSQL (or Cosmos DB for PostgreSQL for sharding)."
  },
  {
    id: 242,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "In Azure SQL Managed Instance, what are the two service tiers?",
    choices: [
      "General Purpose and Business Critical (plus Next-Gen General Purpose)",
      "Hot and Archive",
      "Basic and Serverless"
    ],
    correct: 0,
    explanation: "Managed Instance uses vCore tiers: General Purpose (remote Azure Premium Storage) and Business Critical (local SSDs + read replica).",
    memoryTip: "Lift-and-shift SQL Server to PaaS with Linked Servers / SQL Agent = Azure SQL Managed Instance."
  },
  {
    id: 243,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which SQL aggregate function returns the arithmetic mean of a numeric column?",
    choices: ["AVG()", "MEAN()", "MEDIAN()"],
    correct: 0,
    explanation: "`AVG()` computes the average (ignoring NULLs).",
    memoryTip: "Key takeaway: `AVG()` computes the average (ignoring NULLs)."
  },
  {
    id: 244,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What happens when you calculate `AVG(Bonus)` on a column where 2 rows have `100`, 1 row has `NULL`, and 1 row has `0`?",
    choices: [
      "Aggregate functions ignore `NULL`, so `AVG` divides `(100 + 100 + 0) / 3 = 66.67`.",
      "`NULL` is treated as `0`, so it divides by 4 (`50`).",
      "The query fails with division by zero."
    ],
    correct: 0,
    explanation: "SQL aggregates (`AVG`, `SUM`, `COUNT(col)`) ignore `NULL` values (whereas `COUNT(*)` counts all rows including NULLs).",
    memoryTip: "Key takeaway: SQL aggregates (`AVG`, `SUM`, `COUNT(col)`) ignore `NULL` values (whereas `COUNT(*)` counts all rows including NULLs)."
  },
  {
    id: 245,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which constraint ensures a column cannot be left empty when inserting a row?",
    choices: ["NOT NULL", "CHECK", "FOREIGN KEY"],
    correct: 0,
    explanation: "`NOT NULL` rejects any `INSERT` or `UPDATE` that attempts to set the column to `NULL`.",
    memoryTip: "Key takeaway: `NOT NULL` rejects any `INSERT` or `UPDATE` that attempts to set the column to `NULL`."
  },
  {
    id: 246,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "What is 'Data Tier Application (BACPAC)' vs 'DACPAC' in Azure SQL?",
    choices: [
      "A `.dacpac` contains only the database schema/objects; a `.bacpac` contains BOTH the schema and the table data (for export/import).",
      "A `.bacpac` is only for Blob Storage images.",
      "They are identical."
    ],
    correct: 0,
    explanation: "DACPAC = schema only (CI/CD deployments). BACPAC = schema + data (portable export/import).",
    memoryTip: "Power BI modes: Import (RAM, fastest), DirectQuery (live SQL), Direct Lake (OneLake Delta at Import speed)."
  },
  {
    id: 247,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service provides managed MySQL with Flexible Server?",
    choices: ["Azure Database for MySQL", "Azure Cosmos DB", "Azure Data Explorer"],
    correct: 0,
    explanation: "Azure Database for MySQL Flexible Server is the managed MySQL PaaS offering.",
    memoryTip: "Open-source MySQL/LAMP stack on Azure = Azure Database for MySQL."
  },
  {
    id: 248,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "You want to query a SQL table and return `'High'` if `Price > 100` else `'Standard'`. Which SQL expression do you use?",
    choices: ["CASE WHEN Price > 100 THEN 'High' ELSE 'Standard' END", "IF Price > 100 PRINT 'High'", "SWITCH Price > 100"],
    correct: 0,
    explanation: "`CASE WHEN ... THEN ... ELSE ... END` is standard SQL conditional logic inside `SELECT`.",
    memoryTip: "Key takeaway: `CASE WHEN .."
  },
  {
    id: 249,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "standard",
    type: "single",
    question: "Which Azure SQL service is best for a brand-new microservice needing a small, low-cost relational database that pauses overnight?",
    choices: ["Azure SQL Database (Serverless)", "SQL Server on Azure VM", "Azure SQL Managed Instance"],
    correct: 0,
    explanation: "Azure SQL Database Serverless auto-pauses overnight so you pay $0 for compute while idle.",
    memoryTip: "Variable traffic + auto-pause when idle = Azure SQL Database Serverless."
  },
  {
    id: 250,
    source: "Exam Sim 2026",
    domain: "relational",
    domainLabel: "Relational Data & SQL",
    difficulty: "hard",
    type: "single",
    question: "Which statement accurately describes `Azure SQL Database` Elastic Pools?",
    choices: [
      "Multiple databases share a single pool of compute/storage resources to handle non-simultaneous peaks cost-effectively.",
      "A single database spans across 50 Azure regions.",
      "It is an IaaS VM cluster."
    ],
    correct: 0,
    explanation: "Elastic Pools optimize cost for multi-database SaaS apps with staggered peak usage.",
    memoryTip: "Multiple SaaS databases sharing one resource pool = Elastic Pools (Azure SQL DB)."
  }
];

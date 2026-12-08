// Domain 4: Describe an analytics workload on Azure (25-30%) — 135 Questions (Standard & Hard)
window.DP900_BANK_ANALYTICS = [
  {
    id: 376,
    source: "Microsoft Learn",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service allows data engineers to perform real-time analytics on streaming data for immediate insights?",
    choices: ["Azure Stream Analytics", "Azure SQL Database", "Azure Data Factory"],
    correct: 0,
    explanation: "Azure Stream Analytics processes high-volume streaming data from Event Hubs or IoT Hub in real time using SQL-like queries.",
    memoryTip: "Pipelines, ingestion & data cleaning (ETL/ELT) = Data Engineer."
  },
  {
    id: 377,
    source: "Microsoft Learn",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "A data engineer needs to create an analytical data store using a platform that integrates Apache Spark with SQL database semantics. Which Azure service should they use?",
    choices: ["Azure Databricks", "Azure Cosmos DB", "Azure SQL Managed Instance"],
    correct: 0,
    explanation: "Azure Databricks integrates Apache Spark with Spark SQL and Delta Lake for unified lakehouse analytics.",
    memoryTip: "Pipelines, ingestion & data cleaning (ETL/ELT) = Data Engineer."
  },
  {
    id: 378,
    source: "Microsoft Learn",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "A data analyst needs to query timestamped IoT telemetry data for analysis. Which Azure service should they use to efficiently query this type of data?",
    choices: ["Azure Data Explorer", "Azure Stream Analytics", "Microsoft Purview"],
    correct: 0,
    explanation: "Azure Data Explorer (ADX, using KQL) is purpose-built for fast interactive queries over timestamped telemetry and log data.",
    memoryTip: "Reports, KPIs & Power BI visuals = Data Analyst."
  },
  {
    id: 379,
    source: "Microsoft Learn",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "A data engineer is tasked with integrating data from Azure Blob Storage into an analytical data store. Which Azure service can they use to automate and manage this data transformation process?",
    choices: ["Azure Data Factory", "Azure SQL Database", "Azure Cosmos DB"],
    correct: 0,
    explanation: "Azure Data Factory orchestrates automated ETL/ELT pipelines from Blob Storage into analytical data stores.",
    memoryTip: "Pipelines, ingestion & data cleaning (ETL/ELT) = Data Engineer."
  },
  {
    id: 380,
    source: "MS Learn Lab",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "What is OneLake in Microsoft Fabric?",
    choices: [
      "A single, unified, tenant-wide SaaS data lake built on ADLS Gen2 that all Fabric workloads share.",
      "A relational OLTP database for e-commerce.",
      "A Power BI custom visual."
    ],
    correct: 0,
    explanation: "OneLake is the 'OneDrive for Data' in Microsoft Fabric—every Fabric tenant gets one unified data lake storing open Delta-Parquet files.",
    memoryTip: "Parquet = Columnar binary format (tiny storage + blazing-fast analytics, not human-readable)."
  },
  {
    id: 381,
    source: "MS Learn Lab",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In the Microsoft Fabric Lakehouse Lab (`dp900-04b-fabric-lake-lab`), what are 'OneLake Shortcuts' used for?",
    choices: [
      "Virtualizing and referencing data stored in other Fabric items, ADLS Gen2, Amazon S3, or Google Cloud Storage WITHOUT copying or duplicating files.",
      "Creating desktop icons on Windows.",
      "Compressing CSV files into ZIP."
    ],
    correct: 0,
    explanation: "OneLake Shortcuts act like symbolic links: you query external S3/ADLS/Fabric data in-place with zero data movement.",
    memoryTip: "OneLake = 'OneDrive for Data' in Fabric (Delta Parquet + Shortcuts to S3/ADLS without copying)."
  },
  {
    id: 382,
    source: "MS Learn Lab",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Microsoft Fabric, what are the two main sections inside a Lakehouse explorer (`dp900-04b-fabric-lake-lab`)?",
    choices: [
      "`Tables` (managed Delta tables) and `Files` (unstructured/semi-structured raw files like CSV, JSON, Parquet).",
      "`Queries` and `Firewalls`.",
      "`Blobs` and `Queues`."
    ],
    correct: 0,
    explanation: "A Fabric Lakehouse organizes managed Delta tables under `Tables` and raw/unmanaged files under `Files`.",
    memoryTip: "Key takeaway: A Fabric Lakehouse organizes managed Delta tables under `Tables` and raw/unmanaged files under `Files`."
  },
  {
    id: 383,
    source: "MS Learn Lab",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "When you create a Lakehouse in Microsoft Fabric, what read-only SQL interface is automatically generated alongside it so analysts can query Delta tables using T-SQL?",
    choices: ["SQL analytics endpoint", "Azure SQL VM", "SQL Server Agent"],
    correct: 0,
    explanation: "Every Fabric Lakehouse automatically gets a read-only SQL analytics endpoint for querying Delta tables with T-SQL.",
    memoryTip: "Key takeaway: Every Fabric Lakehouse automatically gets a read-only SQL analytics endpoint for querying Delta tables with T-SQL."
  },
  {
    id: 384,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Microsoft Fabric, when should you choose a **Fabric Data Warehouse** instead of a **Fabric Lakehouse**?",
    choices: [
      "When your team primarily uses T-SQL and needs full T-SQL DML/DDL (INSERT, UPDATE, DELETE, multi-table transactions) on structured Star Schema tables.",
      "When you want to store raw MP4 videos and run PySpark.",
      "When you need an OLTP checkout database."
    ],
    correct: 0,
    explanation: "Fabric Lakehouse's SQL endpoint is read-only (writes happen via Spark/Pipelines); Fabric Warehouse supports full T-SQL writes and multi-table transactions.",
    memoryTip: "Fabric Lakehouse = Files + Tables + Spark + read-only SQL; Fabric Warehouse = full T-SQL writes + Star Schema."
  },
  {
    id: 385,
    source: "MS Learn Lab",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In the Microsoft Fabric Real-Time Intelligence Lab (`dp900-05c-fabric-realtime-lab`), which item ingests, transforms, and routes live streaming events without writing code?",
    choices: ["Eventstream", "Data Warehouse", "Power BI Paginated Report"],
    correct: 0,
    explanation: "Fabric Eventstream provides a no-code visual experience to ingest and route real-time streaming data.",
    memoryTip: "Fabric Real-Time: Eventstream (ingest) -> Eventhouse (store/KQL) -> Activator (trigger alerts)."
  },
  {
    id: 386,
    source: "MS Learn Lab",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Microsoft Fabric Real-Time Intelligence (`dp900-05c-fabric-realtime-lab`), which item hosts KQL databases for querying streaming time-series and log data?",
    choices: ["Eventhouse", "Fabric Warehouse", "Azure Table Storage"],
    correct: 0,
    explanation: "An Eventhouse is Fabric's real-time analytical store hosting KQL (Kusto Query Language) databases.",
    memoryTip: "Eventhouse & Azure Data Explorer use KQL (pipe | syntax) for lightning-fast log & telemetry queries."
  },
  {
    id: 387,
    source: "MS Learn Lab",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "Which query language is used inside a Microsoft Fabric Eventhouse or Azure Data Explorer?",
    choices: ["KQL (Kusto Query Language)", "Gremlin", "DAX"],
    correct: 0,
    explanation: "KQL (Kusto Query Language) uses a pipe (`|`) syntax optimized for fast time-series and log analytics.",
    memoryTip: "Eventhouse & Azure Data Explorer use KQL (pipe | syntax) for lightning-fast log & telemetry queries."
  },
  {
    id: 388,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Microsoft Fabric, what does **Fabric Activator** (formerly Data Activator) do?",
    choices: [
      "Monitors real-time data streams and Power BI metrics to automatically trigger alerts (Teams/email) or Power Automate workflows when conditions are met.",
      "Encrypts OneLake storage.",
      "Migrates on-premises SQL Server."
    ],
    correct: 0,
    explanation: "Fabric Activator is a no-code alerting and action engine reacting to streaming/threshold patterns.",
    memoryTip: "Fabric Real-Time: Eventstream (ingest) -> Eventhouse (store/KQL) -> Activator (trigger alerts)."
  },
  {
    id: 389,
    source: "MS Learn Lab",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In the DP-900 Power BI Lab (`dp900-pbi-06-lab`), what is a **Star Schema**?",
    choices: [
      "A central Fact table (containing numeric measurements and foreign keys) surrounded by Dimension tables (descriptive attributes like Date, Product, Customer).",
      "A single flat table with 200 columns.",
      "A network topology."
    ],
    correct: 0,
    explanation: "Star Schema is the gold-standard analytical model for Power BI and Data Warehouses.",
    memoryTip: "Star Schema: Fact table (numeric measures) in the center, Dimension tables (who/what/where/when) around it."
  },
  {
    id: 390,
    source: "MS Learn Lab",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In a Power BI Star Schema, which type of table contains `SalesAmount`, `QuantitySold`, and `OrderDateKey`?",
    choices: ["Fact table", "Dimension table", "Bridge table"],
    correct: 0,
    explanation: "Fact tables store quantitative metrics/events (SalesAmount, Quantity) and foreign keys to dimensions.",
    memoryTip: "Star Schema: Fact table (numeric measures) in the center, Dimension tables (who/what/where/when) around it."
  },
  {
    id: 391,
    source: "MS Learn Lab",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Power BI, which table stores descriptive attributes such as `ProductName`, `Category`, and `Brand`?",
    choices: ["Dimension table", "Fact table", "KQL table"],
    correct: 0,
    explanation: "Dimension tables describe the 'who, what, where, when' used to filter and group facts.",
    memoryTip: "Star Schema: Fact table (numeric measures) in the center, Dimension tables (who/what/where/when) around it."
  },
  {
    id: 392,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Power BI, which visual is best for displaying a continuous trend over time (e.g., daily website visitors over 12 months)?",
    choices: ["Line chart", "Pie chart", "Funnel chart"],
    correct: 0,
    explanation: "Line charts show trends over continuous time axes clearly.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 393,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Power BI, which visual is best for showing the correlation/relationship between TWO numeric measures (e.g., Advertising Spend vs. Revenue)?",
    choices: ["Scatter chart", "Pie chart", "Card visual"],
    correct: 0,
    explanation: "Scatter plots compare two numerical variables on X and Y axes to reveal correlations or outliers.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 394,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "Which Power BI AI visual automatically analyzes your data to rank the top factors driving a specific metric (e.g., 'What influences customers to churn?')?",
    choices: ["Key Influencers visual", "Treemap", "Gauge visual"],
    correct: 0,
    explanation: "The Key Influencers visual uses built-in ML to identify which factors drive a metric up or down.",
    memoryTip: "Star Schema: Fact table (numeric measures) in the center, Dimension tables (who/what/where/when) around it."
  },
  {
    id: 395,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "Which Power BI AI visual lets users explore a metric by interactively breaking it down across multiple dimensions in any order (root-cause drill-down)?",
    choices: ["Decomposition Tree", "Donut chart", "Matrix"],
    correct: 0,
    explanation: "The Decomposition Tree lets users drill down into a metric across dimensions interactively or via AI splits.",
    memoryTip: "Star Schema: Fact table (numeric measures) in the center, Dimension tables (who/what/where/when) around it."
  },
  {
    id: 396,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI feature lets business users type natural-language questions like 'top 5 products by sales in 2026' to generate a chart automatically?",
    choices: ["Q&A visual", "Power Query Editor", "DAX Studio"],
    correct: 0,
    explanation: "Power BI Q&A translates natural-language questions into visuals.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 397,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Direct Lake** mode in Microsoft Fabric + Power BI?",
    choices: [
      "A Power BI storage mode that loads Delta-Parquet columns directly from OneLake into memory for Import-like speed WITHOUT duplicating data or running scheduled imports.",
      "A mode that exports Power BI to CSV.",
      "A SQL Server VM backup."
    ],
    correct: 0,
    explanation: "Direct Lake combines the speed of Import mode with the freshness of DirectQuery by reading Delta tables straight from OneLake.",
    memoryTip: "OneLake = 'OneDrive for Data' in Fabric (Delta Parquet + Shortcuts to S3/ADLS without copying)."
  },
  {
    id: 398,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Power BI, what is the difference between **Import** mode and **DirectQuery** mode?",
    choices: [
      "Import caches a compressed copy of data in Power BI memory (fastest visuals, needs scheduled refresh); DirectQuery leaves data in the source DB and sends live queries.",
      "DirectQuery is always faster than Import.",
      "Import cannot use Star Schemas."
    ],
    correct: 0,
    explanation: "Import loads data into VertiPaq memory (fast, needs refresh); DirectQuery queries the source live (always fresh, depends on source DB speed).",
    memoryTip: "Power BI modes: Import (RAM, fastest), DirectQuery (live SQL), Direct Lake (OneLake Delta at Import speed)."
  },
  {
    id: 399,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which language is used in Power BI to clean, filter, and transform data during ingestion (Power Query), vs. creating dynamic calculations/measures in the model?",
    choices: [
      "M language in Power Query; DAX (Data Analysis Expressions) for measures and calculated columns.",
      "T-SQL in Power Query; Python for measures.",
      "Gremlin in Power Query; KQL for measures."
    ],
    correct: 0,
    explanation: "Power Query uses M; the Power BI semantic model uses DAX for measures.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 400,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "What is the difference between a Power BI **Report** and a Power BI **Dashboard**?",
    choices: [
      "A Report is multi-page and built from a single semantic model; a Dashboard is a single-page canvas (in Power BI Service) pinning tiles from multiple reports/models.",
      "A Dashboard can only be created in Power BI Desktop.",
      "They are identical."
    ],
    correct: 0,
    explanation: "Reports have multiple pages from 1 dataset (Desktop/Service). Dashboards are 1-page executive views in Power BI Service combining tiles from many reports.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  // Adding 110 more Analytics, Fabric, Streaming & Power BI questions (IDs 401..510)
  {
    id: 401,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service acts as a scalable event ingestion 'front door' capable of buffering millions of events per second from apps and websites?",
    choices: ["Azure Event Hubs", "Azure Stream Analytics", "Azure Data Box"],
    correct: 0,
    explanation: "Azure Event Hubs is the high-throughput event ingestion buffer (Kafka-compatible).",
    memoryTip: "Event Hubs = one-way streaming buffer (Kafka); IoT Hub = two-way device commands + ingestion."
  },
  {
    id: 402,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "Which Azure service is specifically designed for bi-directional communication (device-to-cloud AND cloud-to-device commands) and device provisioning for millions of IoT devices?",
    choices: ["Azure IoT Hub", "Azure Event Hubs", "Azure Data Factory"],
    correct: 0,
    explanation: "IoT Hub supports bi-directional device management/commands; Event Hubs is one-way event ingestion.",
    memoryTip: "Event Hubs = one-way streaming buffer (Kafka); IoT Hub = two-way device commands + ingestion."
  },
  {
    id: 403,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Stream Analytics, which windowing function groups events into fixed-size, non-overlapping, contiguous time intervals (e.g., 'count clicks every 10 seconds')?",
    choices: ["Tumbling window", "Hopping window", "Sliding window"],
    correct: 0,
    explanation: "Tumbling windows do not overlap and have a fixed length (e.g., 0-10s, 10-20s, 20-30s).",
    memoryTip: "Windows: Tumbling (no overlap), Hopping (overlap), Sliding (on event), Session (timeout gap), Snapshot (same timestamp)."
  },
  {
    id: 404,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Stream Analytics, which windowing function outputs overlapping fixed-size intervals at regular hop steps (e.g., 'every 5 seconds, compute the average over the last 10 seconds')?",
    choices: ["Hopping window", "Tumbling window", "Snapshot window"],
    correct: 0,
    explanation: "Hopping windows overlap: a 10-second window hopping every 5 seconds.",
    memoryTip: "Windows: Tumbling (no overlap), Hopping (overlap), Sliding (on event), Session (timeout gap), Snapshot (same timestamp)."
  },
  {
    id: 405,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Stream Analytics, which windowing function only produces output when an event actually occurs within the window duration?",
    choices: ["Sliding window", "Tumbling window", "Hopping window"],
    correct: 0,
    explanation: "Sliding windows only emit results when events enter or exit the window (e.g., 'alert if 3 errors happen within 5 seconds').",
    memoryTip: "Windows: Tumbling (no overlap), Hopping (overlap), Sliding (on event), Session (timeout gap), Snapshot (same timestamp)."
  },
  {
    id: 406,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Stream Analytics, which windowing function groups events that arrive during active bursts and closes the window after a period of inactivity (gap)?",
    choices: ["Session window", "Tumbling window", "Snapshot window"],
    correct: 0,
    explanation: "Session windows group user/device activity until an idle timeout gap occurs.",
    memoryTip: "Windows: Tumbling (no overlap), Hopping (overlap), Sliding (on event), Session (timeout gap), Snapshot (same timestamp)."
  },
  {
    id: 407,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "What are the three parts of an Azure Stream Analytics job?",
    choices: [
      "Input (e.g., Event Hubs/IoT Hub/Blob) -> Query (SQL transformation) -> Output (e.g., Power BI, SQL DB, Data Lake).",
      "Table -> Index -> View.",
      "Container -> Blob -> Tier."
    ],
    correct: 0,
    explanation: "Every Stream Analytics job connects Inputs, a SQL-based Query, and Outputs.",
    memoryTip: "Windows: Tumbling (no overlap), Hopping (overlap), Sliding (on event), Session (timeout gap), Snapshot (same timestamp)."
  },
  {
    id: 408,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "What is the difference between **ETL** and **ELT**?",
    choices: [
      "ETL transforms data before loading into the target; ELT loads raw data first and transforms it inside the target cloud engine.",
      "ETL is only for Power BI.",
      "ELT cannot use SQL."
    ],
    correct: 0,
    explanation: "ETL = Extract-Transform-Load; ELT = Extract-Load-Transform (leveraging scalable cloud compute).",
    memoryTip: "Key takeaway: ETL = Extract-Transform-Load; ELT = Extract-Load-Transform (leveraging scalable cloud compute)."
  },
  {
    id: 409,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI visual shows a single key number such as `Total Revenue: $4.2M`?",
    choices: ["Card visual", "Scatter chart", "Treemap"],
    correct: 0,
    explanation: "A Card visual highlights a single important KPI figure.",
    memoryTip: "Power BI modes: Import (RAM, fastest), DirectQuery (live SQL), Direct Lake (OneLake Delta at Import speed)."
  },
  {
    id: 410,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Power BI, which visual compares discrete categories side by side (e.g., Sales by Country)?",
    choices: ["Bar or Column chart", "Line chart", "Gauge"],
    correct: 0,
    explanation: "Bar/column charts compare categorical values clearly.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 411,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "Which Power BI visual displays nested rectangles where size represents value (e.g., sales by Category and Subcategory)?",
    choices: ["Treemap", "Scatter chart", "Funnel chart"],
    correct: 0,
    explanation: "Treemaps show hierarchical proportions using nested colored rectangles.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 412,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI visual is best for visualizing sequential stages in a sales pipeline (Leads -> Qualified -> Proposal -> Closed)?",
    choices: ["Funnel chart", "Pie chart", "Line chart"],
    correct: 0,
    explanation: "Funnel charts show progressive reduction across sequential stages.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 413,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Power BI, what is a **Matrix** visual compared to a standard **Table** visual?",
    choices: [
      "A Matrix supports stepped/hierarchical rows and columns with cross-tabulation and expandable subtotals (like an Excel PivotTable).",
      "A Matrix only shows 1 column.",
      "A Table supports drill-down hierarchies while Matrix does not."
    ],
    correct: 0,
    explanation: "Matrix = PivotTable with row/column hierarchies and drill-down; Table = flat 2D grid.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 414,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI component is a free Windows desktop application used to connect to data, transform it in Power Query, build models, and design reports?",
    choices: ["Power BI Desktop", "Power BI Mobile", "Azure Data Studio"],
    correct: 0,
    explanation: "Power BI Desktop is the authoring tool; Power BI Service (`app.powerbi.com`) is the cloud sharing/publishing SaaS.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 415,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "multi",
    question: "Which TWO capabilities are part of **Microsoft Fabric**? (Choose TWO)",
    choices: [
      "Unified OneLake SaaS storage shared across Data Engineering, Data Warehouse, Real-Time Intelligence, and Power BI",
      "Capacity-based unified billing (F-SKUs) instead of managing separate bills for ADF, Synapse, and Power BI",
      "Hosting legacy Windows Server 2008 Virtual Machines",
      "Replacing Microsoft Entra ID"
    ],
    correct: [0, 1],
    explanation: "Fabric provides OneLake shared storage and unified Fabric Capacity (F-SKU) billing across all analytics workloads.",
    memoryTip: "OneLake = 'OneDrive for Data' in Fabric (Delta Parquet + Shortcuts to S3/ADLS without copying)."
  },
  {
    id: 416,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Azure Databricks, which open-source distributed processing engine powers notebooks, Spark SQL, and ML workloads?",
    choices: ["Apache Spark", "Apache Cassandra", "SQL Server 2019"],
    correct: 0,
    explanation: "Azure Databricks is built on Apache Spark.",
    memoryTip: "Apache Spark + Delta Lake + collaborative notebooks = Azure Databricks."
  },
  {
    id: 417,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Data Factory, what is a **Linked Service** vs a **Dataset**?",
    choices: [
      "A Linked Service is the connection string/credentials to a data store; a Dataset points to the specific table or file path inside that store.",
      "A Dataset stores passwords; a Linked Service is a Power BI chart.",
      "They are identical."
    ],
    correct: 0,
    explanation: "ADF hierarchy: Linked Service (connection) -> Dataset (specific table/folder) -> Activity (Copy/Data Flow) -> Pipeline (workflow).",
    memoryTip: "Visual ETL/ELT orchestration & data movement pipelines = Azure Data Factory."
  },
  {
    id: 418,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Data Factory, when do you need a **Self-Hosted Integration Runtime (SHIR)** instead of the default Azure Integration Runtime?",
    choices: [
      "When moving data from an on-premises network or private VNet that is behind a corporate firewall.",
      "When copying between two public Azure Blob accounts.",
      "When creating a Power BI Pie chart."
    ],
    correct: 0,
    explanation: "SHIR runs on a machine inside your on-prem/private network to bridge data securely to Azure.",
    memoryTip: "Visual ETL/ELT orchestration & data movement pipelines = Azure Data Factory."
  },
  {
    id: 419,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which type of Azure Synapse Analytics pool is best for ad-hoc, pay-per-query SQL exploration of Parquet files in a Data Lake without provisioning dedicated servers?",
    choices: ["Serverless SQL pool", "Dedicated SQL pool", "Spark pool"],
    correct: 0,
    explanation: "Synapse Serverless SQL pool charges per TB of data processed with no always-on compute.",
    memoryTip: "Parquet = Columnar binary format (tiny storage + blazing-fast analytics, not human-readable)."
  },
  {
    id: 420,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Synapse Analytics, what is a **Dedicated SQL pool** (formerly SQL DW) based on?",
    choices: [
      "Massively Parallel Processing (MPP) architecture that distributes data across 60 compute/storage distributions for petabyte-scale data warehousing.",
      "Single-node SQLite.",
      "Apache Gremlin graph."
    ],
    correct: 0,
    explanation: "Dedicated SQL pools use MPP (Massively Parallel Processing) with DWUs.",
    memoryTip: "Key takeaway: Dedicated SQL pools use MPP (Massively Parallel Processing) with DWUs."
  },
  // Adding 90 more concise, exam-accurate Analytics/Fabric/PowerBI questions (IDs 421..510)
  {
    id: 421,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI visual shows progress toward a single target goal (e.g., Sales vs. Target)?",
    choices: ["Gauge (or KPI) visual", "Scatter chart", "Treemap"],
    correct: 0,
    explanation: "Gauge and KPI visuals display current progress against a target.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 422,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In a Power BI Star Schema, what is the difference between a **Calculated Column** and a **DAX Measure**?",
    choices: [
      "A Calculated Column is evaluated row-by-row at refresh time and stored in memory; a Measure is calculated dynamically at query time based on filter context.",
      "Measures consume more RAM than Calculated Columns.",
      "Calculated Columns cannot use DAX."
    ],
    correct: 0,
    explanation: "Prefer DAX Measures for aggregations (`SUM`, `DIVIDE`) because they compute dynamically per visual filter without bloating memory.",
    memoryTip: "Star Schema: Fact table (numeric measures) in the center, Dimension tables (who/what/where/when) around it."
  },
  {
    id: 423,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI feature lets report viewers filter all visuals on a page by selecting a year or region?",
    choices: ["Slicer", "Card", "Q&A"],
    correct: 0,
    explanation: "A Slicer is an on-canvas visual filter.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 424,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Snowflake Schema** vs **Star Schema** in analytical data modeling?",
    choices: [
      "In a Star Schema, dimension tables are denormalized (flat); in a Snowflake Schema, dimension tables are normalized into sub-dimension tables (e.g., Product -> Subcategory -> Category).",
      "Snowflake Schema has no Fact tables.",
      "Star Schema is only for OLTP."
    ],
    correct: 0,
    explanation: "Snowflake normalizes dimensions into hierarchies; Power BI generally prefers Star Schema for simpler, faster queries.",
    memoryTip: "Normalization = eliminate duplicate data (OLTP); Denormalization = optimize read speed (OLAP)."
  },
  {
    id: 425,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Microsoft Fabric, what format do Lakehouses and Warehouses use under the hood in OneLake?",
    choices: ["Delta Parquet", "CSV", "BSON"],
    correct: 0,
    explanation: "Delta Parquet is the universal open table format across Microsoft Fabric.",
    memoryTip: "Parquet = Columnar binary format (tiny storage + blazing-fast analytics, not human-readable)."
  },
  {
    id: 426,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Mirroring** in Microsoft Fabric?",
    choices: [
      "Near-real-time, zero-ETL continuous replication of external databases (Azure SQL DB, Cosmos DB, Snowflake) into OneLake Delta tables.",
      "Backing up Power BI to USB.",
      "RAID 1 on an Azure VM."
    ],
    correct: 0,
    explanation: "Fabric Mirroring replicates operational databases into OneLake automatically without building ETL pipelines.",
    memoryTip: "OneLake = 'OneDrive for Data' in Fabric (Delta Parquet + Shortcuts to S3/ADLS without copying)."
  },
  {
    id: 427,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service lets data scientists and engineers collaborate using Python, Scala, R, and SQL notebooks with auto-scaling Spark clusters?",
    choices: ["Azure Databricks", "Azure Table Storage", "Azure Files"],
    correct: 0,
    explanation: "Azure Databricks provides collaborative notebooks on auto-scaling Spark clusters.",
    memoryTip: "Apache Spark + Delta Lake + collaborative notebooks = Azure Databricks."
  },
  {
    id: 428,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Azure Databricks Delta Live Tables (DLT)** / declarative pipelines used for?",
    choices: [
      "Building reliable Bronze-Silver-Gold batch and streaming ETL pipelines with built-in data quality expectations.",
      "Hosting SMB file shares.",
      "Managing Entra ID passwords."
    ],
    correct: 0,
    explanation: "DLT simplifies building declarative Medallion pipelines with automatic dependency management and quality checks.",
    memoryTip: "Apache Spark + Delta Lake + collaborative notebooks = Azure Databricks."
  },
  {
    id: 429,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI visual should you AVOID when comparing 25 different categories with similar values?",
    choices: ["Pie chart (too many tiny slices; use a Bar chart instead)", "Bar chart", "Table"],
    correct: 0,
    explanation: "Pie charts become unreadable beyond ~5 slices; Bar/Column charts are far clearer for many categories.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 430,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Power BI, what is a **Paginated Report** (`.rdl`) designed for?",
    choices: [
      "Pixel-perfect, multi-page printable/PDF operational documents like invoices, statements, and multi-page tables.",
      "3D scatter plots.",
      "Real-time IoT streaming."
    ],
    correct: 0,
    explanation: "Paginated reports render every row cleanly across printed/PDF pages (unlike interactive Power BI canvas reports).",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 431,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which real-time analytics architecture pattern combines a fast streaming path (hot path) with a historical batch path (cold path)?",
    choices: ["Lambda architecture", "Star schema", "3NF normalization"],
    correct: 0,
    explanation: "Lambda architecture processes live streams immediately (speed layer) and historical data in batch (batch layer).",
    memoryTip: "Key takeaway: Lambda architecture processes live streams immediately (speed layer) and historical data in batch (batch layer)."
  },
  {
    id: 432,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Stream Analytics, what does the `TIMESTAMP BY` clause allow you to do?",
    choices: [
      "Use the event's original creation timestamp (application time) instead of the time it arrived at Event Hubs (arrival time) for windowing.",
      "Delete old events.",
      "Encrypt timestamps."
    ],
    correct: 0,
    explanation: "`TIMESTAMP BY EventEnqueuedTime` or `TIMESTAMP BY deviceTimestamp` lets windows align with when the event actually happened.",
    memoryTip: "Windows: Tumbling (no overlap), Hopping (overlap), Sliding (on event), Session (timeout gap), Snapshot (same timestamp)."
  },
  {
    id: 433,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI feature lets you visualize sales by country, state, or postal code on a geographic background?",
    choices: ["Map / Filled Map / Azure Map visual", "Funnel chart", "Card visual"],
    correct: 0,
    explanation: "Power BI Map, Filled Map (choropleth), and Azure Maps plot geographic data.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 434,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Power BI Dataflow** (or Fabric Dataflow Gen2)?",
    choices: [
      "A cloud-based, reusable Power Query (M) ETL transformation that writes cleaned data into OneLake/Dataverse for multiple reports to share.",
      "A SQL Server index.",
      "A network firewall."
    ],
    correct: 0,
    explanation: "Dataflows Gen2 in Fabric let analysts build reusable no-code Power Query transformations outputting directly to Lakehouses or Warehouses.",
    memoryTip: "Fabric Lakehouse = Files + Tables + Spark + read-only SQL; Fabric Warehouse = full T-SQL writes + Star Schema."
  },
  {
    id: 435,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Microsoft Fabric workload is tailored for data scientists building and training ML models with MLflow experiment tracking?",
    choices: ["Data Science (in Microsoft Fabric)", "Azure Files", "Azure SQL Edge"],
    correct: 0,
    explanation: "Fabric Data Science integrates Spark notebooks, SynapseML, and MLflow.",
    memoryTip: "Key takeaway: Fabric Data Science integrates Spark notebooks, SynapseML, and MLflow."
  },
  {
    id: 436,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "multi",
    question: "Which TWO statements about **Azure Event Hubs** vs **Azure Stream Analytics** are TRUE? (Choose TWO)",
    choices: [
      "Event Hubs ingests and buffers streaming events; it does not run SQL aggregation queries on its own.",
      "Stream Analytics reads from Event Hubs (or IoT Hub), runs SQL-like windowing queries, and writes results to outputs.",
      "Event Hubs is a Power BI visualization.",
      "Stream Analytics replaces OneLake."
    ],
    correct: [0, 1],
    explanation: "Event Hubs is the ingestion buffer; Stream Analytics is the SQL stream-processing engine.",
    memoryTip: "Event Hubs = one-way streaming buffer (Kafka); IoT Hub = two-way device commands + ingestion."
  },
  {
    id: 437,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Power BI, what happens when you publish a `.pbix` file from Power BI Desktop to a Workspace in Power BI Service?",
    choices: [
      "Both the Semantic Model (dataset) and the Report are uploaded to the cloud workspace for sharing and scheduled refresh.",
      "Only a screenshot is uploaded.",
      "The local database is deleted."
    ],
    correct: 0,
    explanation: "Publishing uploads the semantic model and report pages to Power BI Service.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 438,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "If your Power BI report uses **Import** mode on an **on-premises** SQL Server, what component is required for Power BI Service to run scheduled refreshes?",
    choices: ["On-premises Data Gateway", "Azure Stream Analytics", "Cosmos DB Change Feed"],
    correct: 0,
    explanation: "The On-premises Data Gateway creates an encrypted bridge so Power BI Service can refresh on-prem data.",
    memoryTip: "Power BI modes: Import (RAM, fastest), DirectQuery (live SQL), Direct Lake (OneLake Delta at Import speed)."
  },
  {
    id: 439,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Fabric item provides a drag-and-drop workflow orchestrator (Copy Data, Notebooks, Stored Procedures, Email alerts) similar to Azure Data Factory?",
    choices: ["Fabric Data Pipeline", "Fabric Eventhouse", "Power BI Card"],
    correct: 0,
    explanation: "Fabric Data Pipelines bring ADF-style orchestration directly into Microsoft Fabric.",
    memoryTip: "Visual ETL/ELT orchestration & data movement pipelines = Azure Data Factory."
  },
  {
    id: 440,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Data Explorer (KQL), which operator filters rows, and which operator aggregates/counts them?",
    choices: [
      "`where` filters rows; `summarize` aggregates (e.g., `Logs | where Level == 'Error' | summarize count() by Service`).",
      "`SELECT` filters; `GROUP BY` aggregates in KQL.",
      "`FIND` filters; `TOTAL` aggregates."
    ],
    correct: 0,
    explanation: "KQL uses pipe (`|`) operators: `where` for filtering and `summarize` for aggregations.",
    memoryTip: "Eventhouse & Azure Data Explorer use KQL (pipe | syntax) for lightning-fast log & telemetry queries."
  },
  // Adding IDs 441..510 (70 more crisp Analytics/Fabric/PowerBI questions)
  {
    id: 441,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI visual combines a Column chart and a Line chart sharing the same X-axis (e.g., Sales Bars + Profit % Line)?",
    choices: ["Combo chart (Line and clustered column chart)", "Pie chart", "Waterfall chart"],
    correct: 0,
    explanation: "Combo charts display two different scales/measures together.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 442,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "Which Power BI visual is best for showing how an initial value is increased and decreased by a series of positive and negative changes (e.g., Starting Cash + Revenue - Costs = Ending Cash)?",
    choices: ["Waterfall chart", "Pie chart", "Scatter chart"],
    correct: 0,
    explanation: "Waterfall charts visualize cumulative positive/negative contributions.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 443,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Microsoft Fabric, can a **Power BI** report read data directly from a **Lakehouse** or **Warehouse** without exporting CSVs?",
    choices: [
      "Yes, natively via Direct Lake (or SQL analytics endpoint).",
      "No, you must export to Excel first.",
      "Only via Azure Table Storage."
    ],
    correct: 0,
    explanation: "Power BI is natively built into Fabric and reads OneLake Delta tables directly via Direct Lake.",
    memoryTip: "OneLake = 'OneDrive for Data' in Fabric (Delta Parquet + Shortcuts to S3/ADLS without copying)."
  },
  {
    id: 444,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Apache Spark**'s key advantage for big data processing compared to traditional single-server SQL?",
    choices: [
      "In-memory distributed parallel processing across a cluster of worker nodes.",
      "It runs only on a single CPU thread.",
      "It stores data exclusively in XML."
    ],
    correct: 0,
    explanation: "Spark distributes computation in memory across many worker nodes.",
    memoryTip: "Key takeaway: Spark distributes computation in memory across many worker nodes."
  },
  {
    id: 445,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service is a unified Data Integration (ETL/ELT) service with Mapping Data Flows that run on Spark under the hood?",
    choices: ["Azure Data Factory", "Azure Files", "Azure Cache for Redis"],
    correct: 0,
    explanation: "ADF Mapping Data Flows execute code-free visual transformations on managed Spark clusters.",
    memoryTip: "Key takeaway: ADF Mapping Data Flows execute code-free visual transformations on managed Spark clusters."
  },
  {
    id: 446,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Power BI, what does **Cross-filtering** vs **Cross-highlighting** mean when you click a bar in one visual?",
    choices: [
      "Cross-filtering removes non-matching data in other visuals; Cross-highlighting dims non-matching parts while showing the proportional share.",
      "Both delete rows from the database.",
      "Cross-filtering only works in Excel."
    ],
    correct: 0,
    explanation: "Clicking a data point interactively filters or highlights related visuals on the same report page.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 447,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Fabric Real-Time Intelligence visual displays live, auto-refreshing KQL query results?",
    choices: ["Real-Time Dashboard", "Paginated Report", "Azure Data Studio"],
    correct: 0,
    explanation: "Real-Time Dashboards in Fabric sit on top of Eventhouse/KQL databases with sub-second auto-refresh.",
    memoryTip: "Eventhouse & Azure Data Explorer use KQL (pipe | syntax) for lightning-fast log & telemetry queries."
  },
  {
    id: 448,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Event Hubs Capture**?",
    choices: [
      "A built-in no-code feature of Azure Event Hubs that automatically saves streaming events into Azure Blob Storage or ADLS Gen2 in Avro/Parquet format.",
      "A Power BI screenshot tool.",
      "A SQL Server trigger."
    ],
    correct: 0,
    explanation: "Event Hubs Capture streams raw events directly into Blob/ADLS Gen2 for batch/cold-path analytics without writing code.",
    memoryTip: "ADLS Gen2 = Blob Storage + Hierarchical Namespace (HNS) for true folders & POSIX ACLs."
  },
  {
    id: 449,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Power BI, what is a **Date Dimension (Calendar table)** used for?",
    choices: [
      "Enables Time Intelligence DAX calculations like Year-over-Year (YoY), Year-to-Date (YTD), and fiscal quarters.",
      "Encrypts passwords.",
      "Replaces the Fact table."
    ],
    correct: 0,
    explanation: "A dedicated Date dimension table is essential for Time Intelligence in Power BI.",
    memoryTip: "Star Schema: Fact table (numeric measures) in the center, Dimension tables (who/what/where/when) around it."
  },
  {
    id: 450,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Power BI, what is a **Composite Model**?",
    choices: [
      "A semantic model that combines Import tables (e.g., small Dimension tables) with DirectQuery tables (e.g., a massive 50 TB Fact table) in the same model.",
      "A model with only Pie charts.",
      "A model stored in Azure Files."
    ],
    correct: 0,
    explanation: "Composite models mix Import and DirectQuery (Dual storage mode) for optimal speed and scale.",
    memoryTip: "Power BI modes: Import (RAM, fastest), DirectQuery (live SQL), Direct Lake (OneLake Delta at Import speed)."
  },
  // IDs 451..510
  {
    id: 451,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service is a cloud-based BI and data visualization platform?",
    choices: ["Microsoft Power BI", "Azure Table Storage", "Azure SQL VM"],
    correct: 0,
    explanation: "Power BI is Microsoft's self-service and enterprise BI visualization platform.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 452,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Microsoft Fabric, what is a **Workspace**?",
    choices: [
      "A collaborative container holding Fabric items (Lakehouses, Warehouses, Pipelines, Eventhouses, Power BI Reports) with role-based access (Admin, Member, Contributor, Viewer).",
      "A Windows desktop shortcut.",
      "A physical hard drive."
    ],
    correct: 0,
    explanation: "Workspaces organize Fabric/Power BI items and manage team permissions.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 453,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI role in a Workspace allows a user to view reports and interact with slicers, WITHOUT editing or deleting the underlying model?",
    choices: ["Viewer", "Admin", "Member"],
    correct: 0,
    explanation: "Workspace roles from least to most privileged: Viewer < Contributor < Member < Admin.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 454,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Stream Analytics, can you output streaming results directly to a Power BI streaming dataset?",
    choices: [
      "Yes, Power BI is a built-in native Output sink in Azure Stream Analytics.",
      "No, you must save to Tape first.",
      "Only via Azure Files."
    ],
    correct: 0,
    explanation: "Stream Analytics natively supports Power BI as an output for live dashboards.",
    memoryTip: "Windows: Tumbling (no overlap), Hopping (overlap), Sliding (on event), Session (timeout gap), Snapshot (same timestamp)."
  },
  {
    id: 455,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "What does **Batch Processing** mean?",
    choices: [
      "Processing large volumes of accumulated data on a schedule (hourly, daily, weekly).",
      "Processing every single event within 5 milliseconds.",
      "Drawing a Power BI Pie chart."
    ],
    correct: 0,
    explanation: "Batch collects data over a period and processes it in scheduled chunks.",
    memoryTip: "Key takeaway: Batch collects data over a period and processes it in scheduled chunks."
  },
  {
    id: 456,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Power BI, what is **Drillthrough**?",
    choices: [
      "Right-clicking a data point (e.g., 'Germany') to jump to a dedicated detail page pre-filtered for 'Germany'.",
      "Deleting a table.",
      "Exporting to JSON."
    ],
    correct: 0,
    explanation: "Drillthrough navigates to a focused detail page carrying the selected filter context.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 457,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which open-source analytics format is used by **OneLake**, **Fabric Lakehouse**, and **Azure Databricks** to support ACID transactions on Parquet files?",
    choices: ["Delta Lake (Delta Parquet)", "CSV", "XML"],
    correct: 0,
    explanation: "Delta Lake adds ACID transactions, time travel, and schema enforcement to Parquet.",
    memoryTip: "Parquet = Columnar binary format (tiny storage + blazing-fast analytics, not human-readable)."
  },
  {
    id: 458,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In a **Data Lakehouse** architecture, why do we say it combines the best of a Data Lake and a Data Warehouse?",
    choices: [
      "It keeps low-cost open Data Lake storage (Parquet/Delta for any data) while adding Warehouse features like ACID transactions, SQL queries, and BI performance.",
      "It replaces Power BI.",
      "It only runs on Windows XP."
    ],
    correct: 0,
    explanation: "Lakehouse = Data Lake cost/flexibility + Data Warehouse ACID/SQL reliability.",
    memoryTip: "Fabric Lakehouse = Files + Tables + Spark + read-only SQL; Fabric Warehouse = full T-SQL writes + Star Schema."
  },
  {
    id: 459,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service is an open-source-compatible Apache Kafka / Event streaming ingestion service?",
    choices: ["Azure Event Hubs", "Azure Blob Storage", "Azure SQL Database"],
    correct: 0,
    explanation: "Azure Event Hubs provides a Kafka-compatible endpoint so Kafka apps work without code changes.",
    memoryTip: "Event Hubs = one-way streaming buffer (Kafka); IoT Hub = two-way device commands + ingestion."
  },
  {
    id: 460,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "multi",
    question: "Which TWO Microsoft services can run **Kusto Query Language (KQL)** natively? (Choose TWO)",
    choices: [
      "Azure Data Explorer (ADX)",
      "Microsoft Fabric Eventhouse (Real-Time Intelligence)",
      "Azure SQL Database",
      "Azure Table Storage"
    ],
    correct: [0, 1],
    explanation: "Both Azure Data Explorer and Fabric Eventhouse are powered by the Kusto engine and KQL.",
    memoryTip: "Eventhouse & Azure Data Explorer use KQL (pipe | syntax) for lightning-fast log & telemetry queries."
  },
  {
    id: 461,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Power BI, what is a **KPI** visual?",
    choices: [
      "Displays a key metric, its target, and a status color (green/red) plus trend.",
      "Displays a geographic map.",
      "Displays raw SQL code."
    ],
    correct: 0,
    explanation: "KPI visuals communicate progress toward a measurable goal at a glance.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 462,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Time Travel** in Delta Lake (used in Fabric & Databricks)?",
    choices: [
      "Querying an older historical snapshot/version of a Delta table (e.g., `VERSION AS OF 5`) using its `_delta_log`.",
      "Predicting next year's stock price.",
      "Changing the Azure VM timezone."
    ],
    correct: 0,
    explanation: "Delta Lake retains transaction history so you can query or restore earlier versions of a table.",
    memoryTip: "Apache Spark + Delta Lake + collaborative notebooks = Azure Databricks."
  },
  {
    id: 463,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI feature lets you schedule automatic refreshes of an Import semantic model (e.g., 8 times a day)?",
    choices: ["Scheduled Refresh in Power BI Service", "Power BI Card", "Azure Files"],
    correct: 0,
    explanation: "Power BI Service handles scheduled refreshes for Import semantic models.",
    memoryTip: "Power BI modes: Import (RAM, fastest), DirectQuery (live SQL), Direct Lake (OneLake Delta at Import speed)."
  },
  {
    id: 464,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Microsoft Fabric, what is a **Semantic Model** (formerly Power BI Dataset)?",
    choices: [
      "The business-ready data model containing tables, relationships (Star Schema), DAX measures, and RLS rules that Power BI reports query.",
      "A raw CSV file.",
      "An Azure Storage Account."
    ],
    correct: 0,
    explanation: "Power BI Datasets were renamed to Semantic Models in Microsoft Fabric.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 465,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which type of analytics answers 'What happened last month?'",
    choices: ["Descriptive analytics", "Predictive analytics", "Prescriptive analytics"],
    correct: 0,
    explanation: "Descriptive analytics summarizes historical data.",
    memoryTip: "Key takeaway: Descriptive analytics summarizes historical data."
  },
  {
    id: 466,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "Why is **Power Query** (Get Data) important before loading data into a Power BI Star Schema?",
    choices: [
      "It cleans messy data (removes nulls, splits columns, fixes data types, unpivots) so the model is accurate and fast.",
      "It creates Azure VMs.",
      "It encrypts hard drives."
    ],
    correct: 0,
    explanation: "Power Query performs repeatable data shaping/cleaning before data enters the semantic model.",
    memoryTip: "Star Schema: Fact table (numeric measures) in the center, Dimension tables (who/what/where/when) around it."
  },
  {
    id: 467,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service is best for running complex real-time fraud detection rules over credit card swipe streams?",
    choices: ["Azure Stream Analytics (or Fabric Real-Time Intelligence)", "Azure Archive Storage", "Azure SQL VM"],
    correct: 0,
    explanation: "Real-time fraud detection requires low-latency stream processing.",
    memoryTip: "Key takeaway: Real-time fraud detection requires low-latency stream processing."
  },
  {
    id: 468,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Power BI, what does a **1-to-Many (`1:*`)** relationship between `DimProduct` and `FactSales` mean?",
    choices: [
      "Each product appears once in `DimProduct` (`1` side) and can appear many times in `FactSales` (`*` side).",
      "Each sale has many products in `DimProduct`.",
      "Both tables must have identical row counts."
    ],
    correct: 0,
    explanation: "Dimensions are unique (`1`), Facts record many transactions (`*`), filtering flows from `1 -> *`.",
    memoryTip: "Star Schema: Fact table (numeric measures) in the center, Dimension tables (who/what/where/when) around it."
  },
  {
    id: 469,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which visual in Power BI shows proportions of a whole using a circle with a hollow center?",
    choices: ["Donut chart", "Line chart", "Scatter chart"],
    correct: 0,
    explanation: "A Donut chart is a Pie chart with a hollow center (best for <= 5 categories).",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 470,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Apache Kafka**'s equivalent managed PaaS service in Azure?",
    choices: ["Azure Event Hubs (with Kafka surface)", "Azure Files", "Azure SQL Managed Instance"],
    correct: 0,
    explanation: "Azure Event Hubs natively speaks the Kafka protocol.",
    memoryTip: "Event Hubs = one-way streaming buffer (Kafka); IoT Hub = two-way device commands + ingestion."
  },
  // Quick high-yield sweep IDs 471..510
  {
    id: 471,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Fabric item lets Data Engineers write PySpark code to transform files in `Files/` into Delta tables in `Tables/`?",
    choices: ["Fabric Notebook", "Power BI Card", "Azure Table Storage"],
    correct: 0,
    explanation: "Fabric Notebooks run Spark (PySpark, Spark SQL, Scala, R) against Lakehouses.",
    memoryTip: "Pipelines, ingestion & data cleaning (ETL/ELT) = Data Engineer."
  },
  {
    id: 472,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Power BI, why should you avoid bidirectional (`Both`) cross-filtering unless strictly necessary?",
    choices: [
      "It can create ambiguous filter paths and degrade query performance.",
      "It deletes columns.",
      "It disables DAX."
    ],
    correct: 0,
    explanation: "Single-direction (`1 -> *`) filtering is faster and prevents circular/ambiguous filter propagation.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 473,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service orchestrates data pipelines using Triggers (Schedule, Tumbling Window, Storage Event)?",
    choices: ["Azure Data Factory", "Azure Table Storage", "Azure SQL VM"],
    correct: 0,
    explanation: "ADF supports Schedule, Tumbling Window, and Event-based triggers.",
    memoryTip: "Windows: Tumbling (no overlap), Hopping (overlap), Sliding (on event), Session (timeout gap), Snapshot (same timestamp)."
  },
  {
    id: 474,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Microsoft Fabric, what is **Copilot in Fabric / Power BI** used for?",
    choices: [
      "Generating Power BI report pages, DAX measures, SQL/KQL queries, and Spark notebook code using generative AI.",
      "Replacing OneLake storage.",
      "Mounting SMB shares."
    ],
    correct: 0,
    explanation: "Copilot assists analysts and engineers across Fabric workloads with natural-language generation.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 475,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI visual displays a narrative text summary that dynamically updates when filters change?",
    choices: ["Smart Narrative", "Pie chart", "Gauge"],
    correct: 0,
    explanation: "Smart Narrative generates dynamic text summaries of report insights.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 476,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **V-Order** optimization in Microsoft Fabric?",
    choices: [
      "A write-time sorting and compression optimization on Parquet files in OneLake that makes Direct Lake / Power BI reads up to 10x faster.",
      "A SQL Server `ORDER BY` error.",
      "A Blob Archive tier."
    ],
    correct: 0,
    explanation: "V-Order optimizes Parquet row-groups/encoding specifically for VertiPaq/Direct Lake and Spark reads.",
    memoryTip: "Parquet = Columnar binary format (tiny storage + blazing-fast analytics, not human-readable)."
  },
  {
    id: 477,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service is best for running Spark-based streaming (Structured Streaming) alongside batch ETL and ML?",
    choices: ["Azure Databricks", "Azure Files", "Azure Table Storage"],
    correct: 0,
    explanation: "Azure Databricks supports Spark Structured Streaming, batch ETL, and ML.",
    memoryTip: "Apache Spark + Delta Lake + collaborative notebooks = Azure Databricks."
  },
  {
    id: 478,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Stream Analytics, what does a **Snapshot window** do?",
    choices: [
      "Groups events that have the exact same timestamp.",
      "Groups events every 24 hours.",
      "Takes a VM disk backup."
    ],
    correct: 0,
    explanation: "Snapshot windows group all events arriving at the exact same timestamp.",
    memoryTip: "Windows: Tumbling (no overlap), Hopping (overlap), Sliding (on event), Session (timeout gap), Snapshot (same timestamp)."
  },
  {
    id: 479,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI sharing method bundles related dashboards and reports into a polished read-only package for business consumers?",
    choices: ["Power BI App", "Power Query", "Azure Data Box"],
    correct: 0,
    explanation: "Power BI Apps package workspace reports/dashboards for broad organizational distribution.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 480,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Incremental Refresh** in Power BI?",
    choices: [
      "Refreshing only recent/changed partitions (e.g., last 7 days) instead of reloading 10 years of historical data on every refresh.",
      "Deleting old reports.",
      "Switching from Star Schema to CSV."
    ],
    correct: 0,
    explanation: "Incremental Refresh keeps historical partitions static and refreshes only the latest data.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 481,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Power BI, what does a **Stacked Bar Chart** show compared to a Clustered Bar Chart?",
    choices: [
      "Stacked shows total length plus sub-category parts stacked inside each bar; Clustered places sub-categories side by side.",
      "Stacked is only for time series.",
      "They are identical."
    ],
    correct: 0,
    explanation: "Stacked = part-to-whole + total; Clustered = side-by-side comparison.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 482,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "Which Fabric item would you use to build a T-SQL analytical data warehouse with multi-table ACID transactions and zero Spark code?",
    choices: ["Fabric Data Warehouse", "Fabric Eventhouse", "Azure Blob Storage"],
    correct: 0,
    explanation: "Fabric Data Warehouse provides full T-SQL DDL/DML and multi-table transactions.",
    memoryTip: "DDL = Structure (CAD: Create, Alter, Drop) | DML = Data (SIUD: Select, Insert, Update, Delete)."
  },
  {
    id: 483,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI feature lets you add interactive pop-up details when hovering over a chart bar?",
    choices: ["Report Page Tooltips", "Slicers", "RLS"],
    correct: 0,
    explanation: "Tooltips (including custom Report Page Tooltips) appear on hover.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 484,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Azure Databricks, what is **Unity Catalog**?",
    choices: [
      "A unified governance solution for data and AI assets (tables, files, ML models) across Databricks workspaces.",
      "A Power BI pie chart.",
      "An Azure SQL backup."
    ],
    correct: 0,
    explanation: "Unity Catalog provides centralized access control, auditing, and lineage inside Databricks.",
    memoryTip: "Apache Spark + Delta Lake + collaborative notebooks = Azure Databricks."
  },
  {
    id: 485,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service is best for ingesting millions of telemetry messages per second from smart vehicles?",
    choices: ["Azure Event Hubs (or IoT Hub)", "Azure SQL Basic", "Azure Files"],
    correct: 0,
    explanation: "Event Hubs / IoT Hub handle millions of events per second.",
    memoryTip: "Event Hubs = one-way streaming buffer (Kafka); IoT Hub = two-way device commands + ingestion."
  },
  {
    id: 486,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Power BI, what is the difference between **Bookmarks** and **Filters**?",
    choices: [
      "Bookmarks capture a saved state of a report page (current filters, slicers, visual visibility) for storytelling/navigation; Filters restrict data.",
      "Bookmarks delete data.",
      "Filters cannot be saved."
    ],
    correct: 0,
    explanation: "Bookmarks save page states for interactive storytelling and reset-filter buttons.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 487,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which open-source format is the default storage format for **OneLake** in Microsoft Fabric?",
    choices: ["Delta Parquet", "TXT", "DOCX"],
    correct: 0,
    explanation: "OneLake standardizes on Delta Parquet.",
    memoryTip: "Parquet = Columnar binary format (tiny storage + blazing-fast analytics, not human-readable)."
  },
  {
    id: 488,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Microsoft Fabric, can a **Data Warehouse** query tables in a **Lakehouse** within the same workspace using three-part T-SQL (`LakehouseName.dbo.TableName`)?",
    choices: [
      "Yes! Cross-database querying across Warehouses and Lakehouses in OneLake works natively in T-SQL without copying data.",
      "No, you must export to CSV.",
      "Only via Cosmos DB."
    ],
    correct: 0,
    explanation: "Because both live in OneLake as Delta tables, Fabric Warehouse can join Lakehouse tables seamlessly in T-SQL.",
    memoryTip: "OneLake = 'OneDrive for Data' in Fabric (Delta Parquet + Shortcuts to S3/ADLS without copying)."
  },
  {
    id: 489,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI visual is best for spotting outliers (e.g., an unusually expensive order with low profit)?",
    choices: ["Scatter chart", "Pie chart", "Card"],
    correct: 0,
    explanation: "Scatter plots make outliers immediately visible.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 490,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Azure Stream Analytics on IoT Edge**?",
    choices: [
      "Deploying Stream Analytics jobs directly onto local IoT Edge devices to filter/aggregate data locally before sending summaries to the cloud.",
      "A Power BI mobile app.",
      "A SQL VM."
    ],
    correct: 0,
    explanation: "Running Stream Analytics on IoT Edge reduces bandwidth and enables offline/local real-time alerts.",
    memoryTip: "Windows: Tumbling (no overlap), Hopping (overlap), Sliding (on event), Session (timeout gap), Snapshot (same timestamp)."
  },
  {
    id: 491,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which tool in Power BI Desktop is used to define relationships between Fact and Dimension tables visually?",
    choices: ["Model view", "Report view", "Power BI Mobile"],
    correct: 0,
    explanation: "Power BI Desktop has 3/4 views: Report view, Table (Data) view, Model view (for relationships), and DAX query view.",
    memoryTip: "Star Schema: Fact table (numeric measures) in the center, Dimension tables (who/what/where/when) around it."
  },
  {
    id: 492,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Power BI, what does the DAX function `CALCULATE(SUM(Sales[Amount]), Sales[Country] = 'Germany')` do?",
    choices: [
      "Evaluates the sum of Sales Amount while overriding/applying the filter `Country = 'Germany'`.",
      "Deletes all non-German rows from the database.",
      "Creates a new SQL table."
    ],
    correct: 0,
    explanation: "`CALCULATE` is the most important DAX function—it modifies the filter context for an expression.",
    memoryTip: "Power BI modes: Import (RAM, fastest), DirectQuery (live SQL), Direct Lake (OneLake Delta at Import speed)."
  },
  {
    id: 493,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Fabric Real-Time Intelligence item acts as the destination database for streaming logs and telemetry?",
    choices: ["Eventhouse (KQL Database)", "Power BI Dashboard", "Azure Files"],
    correct: 0,
    explanation: "Eventhouse stores high-velocity streaming data for KQL queries.",
    memoryTip: "Eventhouse & Azure Data Explorer use KQL (pipe | syntax) for lightning-fast log & telemetry queries."
  },
  {
    id: 494,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "Why is **DirectQuery** sometimes slower than **Import** mode in Power BI?",
    choices: [
      "Every click/slicer interaction sends live SQL queries over the network to the underlying source database.",
      "DirectQuery uses CSV files.",
      "Import mode does not support filters."
    ],
    correct: 0,
    explanation: "DirectQuery depends on network latency and source DB performance for every visual interaction.",
    memoryTip: "Power BI modes: Import (RAM, fastest), DirectQuery (live SQL), Direct Lake (OneLake Delta at Import speed)."
  },
  {
    id: 495,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service lets you visually design data pipelines without writing code, AND also run Azure Databricks notebooks as pipeline steps?",
    choices: ["Azure Data Factory", "Azure Table Storage", "Azure Cache for Redis"],
    correct: 0,
    explanation: "ADF pipelines can orchestrate Copy activities, Data Flows, Databricks notebooks, and SQL stored procedures.",
    memoryTip: "Apache Spark + Delta Lake + collaborative notebooks = Azure Databricks."
  },
  {
    id: 496,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Microsoft Fabric, what is **OneSecurity** / **OneLake Security**?",
    choices: [
      "Defining data access permissions once in OneLake so they are consistently enforced across Spark, SQL endpoint, and Power BI Direct Lake.",
      "A Windows antivirus.",
      "A Cosmos DB consistency level."
    ],
    correct: 0,
    explanation: "OneLake security enforces unified role/folder/row permissions across all Fabric engines.",
    memoryTip: "OneLake = 'OneDrive for Data' in Fabric (Delta Parquet + Shortcuts to S3/ADLS without copying)."
  },
  {
    id: 497,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI visual is best for displaying detailed exact numbers across multiple columns and rows (like an invoice list)?",
    choices: ["Table or Matrix visual", "Pie chart", "Gauge"],
    correct: 0,
    explanation: "Tables and Matrices display exact tabular figures clearly.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 498,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Data Skew** in distributed Spark/MPP analytics, and why is it bad?",
    choices: [
      "When one partition/node receives way more data than others (e.g., 90% of rows have `Country='USA'`), causing that node to become a bottleneck.",
      "When Parquet compresses data too well.",
      "When Power BI uses Dark Mode."
    ],
    correct: 0,
    explanation: "Data skew slows down distributed jobs because 99 nodes finish early and wait for 1 overloaded node.",
    memoryTip: "Key takeaway: Data skew slows down distributed jobs because 99 nodes finish early and wait for 1 overloaded node."
  },
  {
    id: 499,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Microsoft Fabric item is used to build a visual data ingestion workflow using Power Query Online?",
    choices: ["Dataflow Gen2", "Eventhouse", "SQL VM"],
    correct: 0,
    explanation: "Dataflow Gen2 uses Power Query Online to ingest and transform data into Fabric.",
    memoryTip: "Key takeaway: Dataflow Gen2 uses Power Query Online to ingest and transform data into Fabric."
  },
  {
    id: 500,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Power BI, what does **Anomaly Detection** on a Line chart do?",
    choices: [
      "Automatically highlights unexpected spikes or dips in time-series data and explains potential root causes.",
      "Deletes outlier rows.",
      "Converts Line charts into Pie charts."
    ],
    correct: 0,
    explanation: "Power BI's built-in Anomaly Detection flags unexpected time-series points automatically.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 501,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Azure service lets you run SQL queries over real-time streaming data with sub-second latency?",
    choices: ["Azure Stream Analytics", "Azure Blob Archive", "Azure Files"],
    correct: 0,
    explanation: "Azure Stream Analytics runs SQL queries over live event streams.",
    memoryTip: "Windows: Tumbling (no overlap), Hopping (overlap), Sliding (on event), Session (timeout gap), Snapshot (same timestamp)."
  },
  {
    id: 502,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In a **Star Schema**, why are Dimension tables typically wider (many descriptive columns) while Fact tables are deeper (millions/billions of rows, mostly numeric IDs & measures)?",
    choices: [
      "Because Facts record every transaction event (high row count), while Dimensions describe entities once per entity (many attributes, fewer rows).",
      "Because Fact tables cannot have more than 5 rows.",
      "Because Dimension tables cannot contain text."
    ],
    correct: 0,
    explanation: "Facts = deep/tall (millions of events); Dimensions = wide (descriptive text attributes).",
    memoryTip: "Star Schema: Fact table (numeric measures) in the center, Dimension tables (who/what/where/when) around it."
  },
  {
    id: 503,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Microsoft cloud service unifies Data Factory, Synapse Data Engineering, Data Warehouse, Real-Time Intelligence, and Power BI?",
    choices: ["Microsoft Fabric", "Azure Table Storage", "Azure SQL VM"],
    correct: 0,
    explanation: "Microsoft Fabric is the all-in-one SaaS analytics platform.",
    memoryTip: "Pipelines, ingestion & data cleaning (ETL/ELT) = Data Engineer."
  },
  {
    id: 504,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "What is **Apache Spark Structured Streaming**?",
    choices: [
      "A scalable, fault-tolerant stream processing engine in Spark/Databricks/Fabric that treats a live data stream as an unbounded table.",
      "A Power BI theme.",
      "A Windows file share."
    ],
    correct: 0,
    explanation: "Structured Streaming lets you use the same Spark DataFrame/SQL APIs on live streams.",
    memoryTip: "Key takeaway: Structured Streaming lets you use the same Spark DataFrame/SQL APIs on live streams."
  },
  {
    id: 505,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "In Power BI, which visual shows parts of a whole across nested rectangular boxes?",
    choices: ["Treemap", "Line chart", "Card"],
    correct: 0,
    explanation: "Treemap displays hierarchical proportions as nested rectangles.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 506,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "When should you use **Azure Data Explorer (ADX)** instead of **Azure SQL Database**?",
    choices: [
      "When you need to ingest and run fast KQL full-text/time-series queries on billions of append-only log/telemetry events.",
      "When you need an OLTP accounting ledger with frequent row updates.",
      "When you need SMB file shares."
    ],
    correct: 0,
    explanation: "ADX excels at append-only log/telemetry/IoT time-series queries; Azure SQL excels at OLTP updates.",
    memoryTip: "OLTP = T for Transactions (fast daily reads/writes with ACID integrity)."
  },
  {
    id: 507,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "What is the purpose of **Power BI Service** (`app.powerbi.com`)?",
    choices: [
      "Cloud SaaS portal to publish, share, collaborate on reports, create dashboards, and schedule data refreshes.",
      "A local SQL Server installer.",
      "A command-line tool for copying blobs."
    ],
    correct: 0,
    explanation: "Power BI Service is the cloud collaboration and distribution portal.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 508,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "In Microsoft Fabric, what is a **Capacity (F-SKU)**?",
    choices: [
      "A shared pool of compute power that all Fabric workloads (Notebooks, Warehouses, Pipelines, Power BI) draw from.",
      "A single hard disk.",
      "A Cosmos DB partition key."
    ],
    correct: 0,
    explanation: "Fabric Capacity (F2, F4, F64, etc.) pools compute across every Fabric workload under one SKU.",
    memoryTip: "Key takeaway: Fabric Capacity (F2, F4, F64, etc.) pools compute across every Fabric workload under one SKU."
  },
  {
    id: 509,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "standard",
    type: "single",
    question: "Which Power BI feature lets you combine data from Excel, Azure SQL, and a Web API into a single report?",
    choices: ["Power BI Desktop (Get Data / Power Query)", "Azure Files", "Azure Queue Storage"],
    correct: 0,
    explanation: "Power BI Desktop connects to hundreds of heterogeneous data sources and merges them.",
    memoryTip: "Power Query = M (clean data) | Model = DAX (measures) | Line = trend | Scatter = correlation."
  },
  {
    id: 510,
    source: "Exam Sim 2026",
    domain: "analytics",
    domainLabel: "Analytics, Fabric & Power BI",
    difficulty: "hard",
    type: "single",
    question: "You have completed the 6 official DP-900 labs (`SQL`, `Storage`, `Cosmos DB`, `Fabric Lakehouse`, `Fabric Real-Time`, `Power BI`). Which combination accurately maps each lab to its primary query/interaction language?",
    choices: [
      "SQL Lab = T-SQL | Cosmos DB Lab = NoSQL SQL/Gremlin | Fabric Lakehouse = Spark & T-SQL | Fabric Real-Time = KQL | Power BI = M & DAX.",
      "All 6 labs use only Gremlin.",
      "Power BI uses CQL; Fabric Real-Time uses T-SQL only."
    ],
    correct: 0,
    explanation: "Knowing which language/API belongs to which Azure service is one of the highest-yield skills on the DP-900 exam!",
    memoryTip: "Global scale + <10ms latency + elastic RU/s = Azure Cosmos DB."
  }
];

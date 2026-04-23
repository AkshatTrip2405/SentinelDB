SentinelDB: IAM & Audit Monitor

SentinelDB is a cybersecurity simulation platform demonstrating Identity & Access Management (IAM) and Database Security Monitoring. It provides a visual way to understand how organizations protect sensitive data through role-based access and real-time behavioral analysis.

🛡️ Project Overview

"SentinelDB is a cybersecurity simulation platform demonstrating Identity & Access Management (IAM) and Database Security Monitoring. It features role-based access control, real-time audit logging, data sensitivity tagging, and an automated threat detection engine that instantly flags suspicious, high-volume access to sensitive patient records."

✨ Key Features

Role-Based Access Control (RBAC): Simulate different user identities (Doctor, Admin, Guest) and observe how the system tracks their specific actions.

Real-time Audit logging: Every interaction with the database is recorded with a timestamp, user ID, and classification level.

Data Sensitivity Tiers: Records are categorized (Standard, Sensitive, Highly Sensitive) to demonstrate tiered security protocols.

Anomaly Detection Engine: A built-in security monitor that triggers alerts when it detects potential data scraping or unauthorized bulk access.

🚀 Tech Stack

React: For a dynamic, state-driven user interface.

Tailwind CSS (v4): For modern, responsive styling.

Lucide React: For clear, professional iconography.

Vite: For a fast and optimized development environment.

💻 Installation & Setup

To run this project locally, follow these steps:

Clone the repository:

git clone [https://github.com/your-username/my-security-project.git](https://github.com/your-username/my-security-project.git)


Install dependencies:

npm install


Run the development server:

npm run dev


🔐 Security Concepts Demonstrated

Least Privilege: Ensuring users only have access to what is necessary for their role.

Continuous Auditing: Maintaining a tamper-evident record of all system interactions.

Behavioral Monitoring: Identifying security threats based on user behavior patterns rather than just static rules.

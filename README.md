# NetGuard IDS

### Network Intrusion Detection & Monitoring System

NetGuard IDS is a network security monitoring platform designed to analyze network traffic, identify suspicious activities, and detect potential network threats through rule-based intrusion detection.

Built with JavaScript and modern web technologies, NetGuard IDS aims to provide real-time network visibility, security event monitoring, and centralized alert management.

> **Project Status:** 🚧 Under Development

---

## Overview

Network security monitoring is essential for identifying suspicious activities and protecting network infrastructure.

NetGuard IDS provides a centralized platform for:

- Monitoring network traffic.
- Analyzing network packets.
- Detecting suspicious network behavior.
- Identifying potential intrusion attempts.
- Generating and managing security alerts.
- Visualizing network activity through a web dashboard.

The system supports both offline PCAP analysis and live network traffic monitoring.

---

## Features

### 1. Network Traffic Monitoring

- Capture and analyze network packets.
- Support PCAP and PCAPNG files.
- Monitor live network traffic.
- Extract source and destination IP addresses.
- Identify TCP, UDP, and ICMP protocols.
- Monitor network connections and traffic statistics.

### 2. Intrusion Detection Engine

Rule-based detection mechanisms for identifying suspicious network activities:

| Detection Rule        | Description                                                                     |
| --------------------- | ------------------------------------------------------------------------------- |
| Port Scan Detection   | Identifies hosts connecting to multiple destination ports within a time window. |
| SYN Flood Indicator   | Detects abnormal TCP SYN traffic patterns.                                      |
| ICMP Flood Indicator  | Identifies unusual ICMP traffic spikes.                                         |
| Brute Force Indicator | Detects repeated failed connection attempts.                                    |
| Suspicious Traffic    | Identifies traffic matching configured security rules.                          |

### 3. Security Alert Management

- Automatically generate security alerts.
- Classify alerts by severity.
- Track alert status.
- Investigate suspicious network activities.
- Maintain security event history.

### 4. Security Monitoring Dashboard

- Network traffic statistics.
- Protocol distribution.
- Network activity visualization.
- Security alert overview.
- Real-time event notifications.

### 5. Reporting

- Filter security events.
- Export alerts to CSV and JSON.
- Review historical network activity.
- Generate security monitoring reports.

---

## Technology Stack

| Component               | Technology          |
| ----------------------- | ------------------- |
| Frontend                | React.js, Vite      |
| Backend                 | Node.js, Express.js |
| Programming Language    | JavaScript          |
| Database                | PostgreSQL          |
| ORM                     | Prisma              |
| Packet Analysis         | TShark / Wireshark  |
| Real-time Communication | Socket.IO           |
| Charts                  | Recharts            |
| Containerization        | Docker              |
| Version Control         | Git / GitHub        |

---

## System Architecture

```text
              Network Traffic
                     |
          +----------+----------+
          |                     |
      PCAP Files          Live Capture
          |                     |
          +----------+----------+
                     |
              TShark Parser
                     |
              Network Events
                     |
              Detection Engine
                     |
          +----------+----------+
          |                     |
      Alert Manager         PostgreSQL
          |                     |
          +----------+----------+
                     |
                REST API
                     |
              React Dashboard
                     |
             Real-time Alerts
```

---

## Project Structure

```text
netguard-ids/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── capture/
│   │   ├── detection/
│   │   ├── websocket/
│   │   └── server.js
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## Installation & Setup

### Prerequisites

- Linux / Ubuntu
- Node.js 24 LTS
- npm
- Docker and Docker Compose
- TShark
- Git

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd netguard-ids
```

### 2. Start PostgreSQL

```bash
docker compose up -d
```

### 3. Setup Backend

```bash
cd backend

npm install
```

Configure environment variables in `.env`:

```env
DATABASE_URL="postgresql://netguard:YOUR_PASSWORD@localhost:5432/netguard_db?schema=public"

PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

Initialize the database:

```bash
npx prisma migrate dev --name init
```

Start the backend:

```bash
npm run dev
```

Backend API:

```text
http://127.0.0.1:4000
```

### 4. Setup Frontend

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

## API Endpoints

| Method | Endpoint      | Description                       |
| ------ | ------------- | --------------------------------- |
| GET    | `/`           | API information                   |
| GET    | `/api/health` | Backend and database health check |

Additional network monitoring and detection endpoints will be implemented in future development phases.

---

## Development Roadmap

- [x] Initial project structure
- [x] Backend initialization
- [x] PostgreSQL integration
- [x] Prisma database setup
- [x] Initial React frontend
- [ ] PCAP file parser
- [ ] Live network packet capture
- [ ] Network traffic analysis
- [ ] Rule-based detection engine
- [ ] Port scan detection
- [ ] SYN flood indicators
- [ ] ICMP flood detection
- [ ] Security alert management
- [ ] Real-time monitoring with Socket.IO
- [ ] Dashboard analytics
- [ ] Automated testing
- [ ] Docker deployment

---

## Security & Privacy

NetGuard IDS is intended for authorized network monitoring and security research.

- Only monitor networks and devices you are authorized to inspect.
- Avoid storing sensitive packet payloads unnecessarily.
- Protect database credentials and API secrets.
- Use appropriate permissions for packet capture.
- Validate and sanitize incoming data.
- Apply authentication and access control before production deployment.

---

## Project Goals

This project is developed as a hands-on cybersecurity portfolio project to explore:

- Network protocols and packet analysis.
- Intrusion detection techniques.
- Network security monitoring.
- Rule-based threat detection.
- Backend development with Node.js.
- Real-time security event processing.
- Database design and system architecture.

---

## Author

**Your Name**

Cybersecurity | Network Security | JavaScript

GitHub: [Your GitHub Profile](https://github.com/YOUR_USERNAME)

---

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.

---

*NetGuard IDS — Monitor. Detect. Protect.*
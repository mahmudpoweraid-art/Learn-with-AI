export interface Topic {
  name: string;
}

export interface SubChapter {
  name: string;
  topics: Topic[];
}

export interface Chapter {
  name:string;
  subchapters: SubChapter[];
}

export interface Subject {
  name: string;
  chapters: Chapter[];
}

export const curriculum: Subject[] = [
  {
    name: "Cyber Security",
    chapters: [
      {
        name: "Chapter 1: Introduction to Cyber Security",
        subchapters: [
          {
            name: "1.1: Core Concepts",
            topics: [
              { name: "The CIA Triad (Confidentiality, Integrity, Availability)" },
              { name: "Authentication, Authorization, and Accounting (AAA)" },
              { name: "Non-repudiation" },
            ]
          },
          {
            name: "1.2: The Threat Landscape",
            topics: [
              { name: "Types of Malware (Viruses, Worms, Trojans, Ransomware, Spyware)" },
              { name: "Social Engineering Attacks (Phishing, Vishing, Smishing, Baiting)" },
              { name: "Denial-of-Service (DoS) and Distributed Denial-of-Service (DDoS) Attacks" },
              { name: "Man-in-the-Middle (MitM) Attacks" },
              { name: "Advanced Persistent Threats (APTs)" },
            ]
          },
          {
            name: "1.3: Security Principles",
            topics: [
                { name: "Principle of Least Privilege" },
                { name: "Defense in Depth" },
                { name: "Zero Trust Security Model" },
            ]
          }
        ]
      },
      {
        name: "Chapter 2: Essential Tools for Network Analysis",
        subchapters: [
            {
                name: "2.1: Getting Started with Wireshark",
                topics: [
                    { name: "Installing Wireshark on Your System" },
                    { name: "Understanding the Wireshark Interface" },
                    { name: "Performing Your First Packet Capture" },
                ]
            }
        ]
      },
      {
        name: "Chapter 3: Practical Network Security",
        subchapters: [
          {
            name: "3.1: Analyzing Network Protocols",
            topics: [
              { name: "Analyzing the TCP/IP Suite with Wireshark" },
              { name: "Capturing and Analyzing DNS and HTTP Traffic" },
              { name: "Understanding IP Addressing through Packet Analysis" },
            ]
          },
          {
            name: "3.2: Applying Security Controls",
            topics: [
              { name: "Observing Firewall Rules in Action with Wireshark" },
              { name: "Detecting Anomalies with IDS/IPS Signatures" },
              { name: "Analyzing VPN Traffic Encapsulation" },
            ]
          }
        ]
      },
      {
        name: "Chapter 4: Applied Cryptography",
        subchapters: [
            {
                name: "4.1: Cryptography in Action",
                topics: [
                    { name: "Symmetric vs. Asymmetric Encryption in Practice" },
                    { name: "Verifying File Integrity with Hashing Tools" },
                    { name: "Generating and Inspecting Digital Signatures" },
                ]
            },
            {
                name: "4.2: Analyzing Encrypted Traffic",
                topics: [
                    { name: "The Role of Certificate Authorities (CAs)" },
                    { name: "Inspecting Certificates in Your Browser" },
                    { name: "Analyzing the SSL/TLS Handshake with Wireshark" },
                ]
            }
        ]
      },
      {
        name: "Chapter 5: Practical Application Security",
        subchapters: [
            {
                name: "5.1: Secure Software Development Practices",
                topics: [
                    { name: "Integrating Security into the SDLC" },
                    { name: "Practical Threat Modeling (STRIDE)" },
                    { name: "Running SAST & DAST Scans on a Sample App" },
                ]
            },
            {
                name: "5.2: Finding Web Vulnerabilities",
                topics: [
                    { name: "Introduction to the OWASP Top 10" },
                    { name: "Detecting SQL Injection with Payloads" },
                    { name: "Identifying Cross-Site Scripting (XSS) Vulnerabilities" },
                    { name: "Testing for Cross-Site Request Forgery (CSRF)" },
                ]
            }
        ]
      },
      {
        name: "Chapter 6: Hands-on Identity and Access Management (IAM)",
        subchapters: [
            {
                name: "6.1: Authentication Mechanisms",
                topics: [
                    { name: "Password Security and Hashing" },
                    { name: "Implementing Multi-Factor Authentication (MFA)" },
                    { name: "Biometrics and Token-based Authentication" },
                ]
            },
            {
                name: "6.2: Authorization Controls",
                topics: [
                    { name: "Configuring Role-Based Access Control (RBAC)" },
                    { name: "Attribute-Based Access Control (ABAC)" },
                    { name: "Setting up Single Sign-On (SSO) with SAML or OAuth" },
                ]
            }
        ]
      },
      {
        name: "Chapter 7: Real-world Security Operations (SecOps)",
        subchapters: [
            {
                name: "7.1: Monitoring and Logging",
                topics: [
                    { name: "Setting up a Basic SIEM" },
                    { name: "Log Analysis and Correlation for Threat Hunting" },
                    { name: "Using Threat Intelligence Feeds" },
                ]
            },
            {
                name: "7.2: Incident Response",
                topics: [
                    { name: "Simulating the Incident Response Lifecycle (PICERL)" },
                    { name: "Digital Forensics Fundamentals with Autopsy" },
                    { name: "Executing Incident Response Playbooks" },
                ]
            }
        ]
      },
      {
        name: "Chapter 8: Practical Cloud Security",
        subchapters: [
            {
                name: "8.1: Cloud Computing Fundamentals",
                topics: [
                    { name: "IaaS, PaaS, SaaS in Practice" },
                    { name: "Public, Private, and Hybrid Clouds" },
                    { name: "Applying the Shared Responsibility Model" },
                ]
            },
            {
                name: "8.2: Securing Cloud Environments",
                topics: [
                    { name: "Configuring Cloud IAM Policies" },
                    { name: "Scanning Containers for Vulnerabilities" },
                    { name: "Using Cloud Security Posture Management (CSPM) Tools" },
                ]
            }
        ]
      },
      {
        name: "Chapter 9: Implementing Governance, Risk, and Compliance (GRC)",
        subchapters: [
            {
                name: "9.1: Applying Security Frameworks",
                topics: [
                    { name: "Applying the NIST Cybersecurity Framework (CSF)" },
                    { name: "Implementing ISO/IEC 27001 Controls" },
                    { name: "Writing Security Policies, Standards, and Procedures" },
                ]
            },
            {
                name: "9.2: Risk and Compliance",
                topics: [
                    { name: "Conducting a Risk Assessment" },
                    { name: "Meeting Compliance Regulations (GDPR, HIPAA, PCI-DSS)" },
                    { name: "The Difference Between Audits and Penetration Tests" },
                ]
            }
        ]
      }
    ]
  },
  {
    name: "Ethical Hacking",
    chapters: [
      {
        name: "Chapter 1: Introduction to Ethical Hacking",
        subchapters: [
          {
            name: "1.1: Fundamentals",
            topics: [
              { name: "What is Ethical Hacking?" },
              { name: "Types of Hackers (White, Black, Grey Hat)" },
              { name: "Penetration Testing vs. Vulnerability Assessment" },
              { name: "Legal Frameworks and Rules of Engagement" },
            ]
          },
          {
            name: "1.2: The Five Phases of Hacking",
            topics: [
              { name: "Phase 1: Reconnaissance" },
              { name: "Phase 2: Scanning" },
              { name: "Phase 3: Gaining Access" },
              { name: "Phase 4: Maintaining Access" },
              { name: "Phase 5: Covering Tracks" },
            ]
          }
        ]
      },
      {
        name: "Chapter 2: Setting Up Your Hacking Lab",
        subchapters: [
            {
                name: "2.1: Virtualization with Kali Linux",
                topics: [
                    { name: "Installing VirtualBox or VMware" },
                    { name: "Installing Kali Linux as a Virtual Machine" },
                    { name: "Basic Kali Linux Navigation and Core Tools" },
                ]
            }
        ]
      },
      {
        name: "Chapter 3: Reconnaissance with Kali Tools",
        subchapters: [
          {
            name: "3.1: Passive Reconnaissance",
            topics: [
              { name: "Information Gathering with Google Dorking" },
              { name: "DNS Enumeration with `dig` and `dnsrecon`" },
              { name: "OSINT with Maltego and theHarvester" },
            ]
          },
          {
            name: "3.2: Active Reconnaissance",
            topics: [
              { name: "Network Scanning and Host Discovery with Nmap" },
              { name: "Advanced Port Scanning Techniques" },
              { name: "OS and Service Fingerprinting with Nmap" },
            ]
          }
        ]
      },
      {
        name: "Chapter 4: Scanning and Enumeration in Practice",
        subchapters: [
            {
                name: "4.1: Advanced Network Scanning",
                topics: [
                    { name: "Automating Scans with Nmap Scripting Engine (NSE)" },
                    { name: "Banner Grabbing with `netcat` and `nmap`" },
                    { name: "Evading Firewalls with Advanced Nmap Scans" },
                ]
            },
            {
                name: "4.2: Enumerating Services",
                topics: [
                    { name: "SMB Enumeration with `enum4linux`" },
                    { name: "SNMP Enumeration with `snmp-check`" },
                    { name: "Enumerating Users with SMTP and LDAP" },
                ]
            }
        ]
      },
      {
        name: "Chapter 5: Vulnerability Analysis and Exploitation",
        subchapters: [
            {
                name: "5.1: Vulnerability Assessment",
                topics: [
                    { name: "Identifying Vulnerabilities with SearchSploit" },
                    { name: "Vulnerability Scanning with Nessus / OpenVAS" },
                    { name: "Analyzing Scan Reports for Exploitable Targets" },
                ]
            },
            {
                name: "5.2: Introduction to Metasploit",
                topics: [
                    { name: "Getting Started with the Metasploit Framework" },
                    { name: "Finding and Configuring Exploits in `msfconsole`" },
                    { name: "Understanding Payloads (Staged vs. Stageless)" },
                ]
            }
        ]
      },
      {
        name: "Chapter 6: System Hacking and Post-Exploitation",
        subchapters: [
            {
                name: "6.1: Gaining Access",
                topics: [
                    { name: "Password Cracking with John the Ripper and Hashcat" },
                    { name: "Exploiting a Known Software Vulnerability" },
                    { name: "Linux and Windows Privilege Escalation Techniques" },
                ]
            },
            {
                name: "6.2: Post-Exploitation with Meterpreter",
                topics: [
                    { name: "Navigating the Target System" },
                    { name: "Maintaining Access with Persistence" },
                    { name: "Clearing Logs and Covering Your Tracks" },
                ]
            }
        ]
      },
      {
        name: "Chapter 7: Practical Malware and Social Engineering",
        subchapters: [
            {
                name: "7.1: Malware Analysis",
                topics: [
                    { name: "Understanding Trojans and Viruses" },
                    { name: "Basic Static and Dynamic Malware Analysis" },
                    { name: "Analyzing Ransomware Attack Vectors" },
                ]
            },
            {
                name: "7.2: Social Engineering",
                topics: [
                    { name: "Using the Social Engineering Toolkit (SET)" },
                    { name: "Crafting a Phishing Campaign" },
                    { name: "Bypassing Physical Security" },
                ]
            }
        ]
      },
      {
        name: "Chapter 8: Hacking Web Applications",
        subchapters: [
            {
                name: "8.1: Web App Recon with Burp Suite",
                topics: [
                    { name: "Setting up Burp Suite for Traffic Interception" },
                    { name: "Directory Busting with `dirb` and `gobuster`" },
                    { name: "Analyzing Web Technologies with `whatweb`" },
                ]
            },
            {
                name: "8.2: Common Web Attacks",
                topics: [
                    { name: "Automating SQL Injection with `sqlmap`" },
                    { name: "Exploiting File Inclusion Vulnerabilities (LFI/RFI)" },
                    { name: "Gaining Shells with Command Injection" },
                    { name: "Exploiting Server-Side Request Forgery (SSRF)" },
                ]
            }
        ]
      },
      {
        name: "Chapter 9: Hacking Wireless Networks",
        subchapters: [
            {
                name: "9.1: Wireless Concepts",
                topics: [
                    { name: "Wi-Fi Encryption Standards (WEP, WPA, WPA2, WPA3)" },
                    { name: "Setting up a Wireless Adapter in Monitor Mode" },
                ]
            },
            {
                name: "9.2: Wireless Attacks with Aircrack-ng",
                topics: [
                    { name: "Capturing Handshakes with the Aircrack-ng Suite" },
                    { name: "Cracking WPA/WPA2 with `aircrack-ng` and Wordlists" },
                    { name: "Creating Rogue Access Points (Evil Twins)" },
                ]
            }
        ]
      },
      {
        name: "Chapter 10: Advanced Topics",
        subchapters: [
            {
                name: "10.1: Mobile, IoT, and Cloud",
                topics: [
                    { name: "Android vs. iOS Security Models" },
                    { name: "Attacking Common IoT Vulnerabilities" },
                    { name: "Pentesting Cloud IAM Misconfigurations" },
                ]
            },
            {
                name: "10.2: Evasion Techniques",
                topics: [
                    { name: "Evading IDS, Firewalls, and Honeypots" },
                    { name: "Breaking Weak Cryptographic Ciphers" },
                    { name: "Bypassing Antivirus with Obfuscation" },
                ]
            }
        ]
      }
    ]
  },
  {
    name: "Data Engineering",
    chapters: [
      {
        name: "Chapter 1: Introduction to Data Engineering",
        subchapters: [
          {
            name: "1.1: Core Concepts",
            topics: [
              { name: "What is a Data Engineer?" },
              { name: "Understanding ETL vs. ELT" },
              { name: "Data Warehouses vs. Data Lakes" },
            ]
          },
          {
            name: "1.2: The Data Lifecycle",
            topics: [
              { name: "Data Ingestion" },
              { name: "Data Storage" },
              { name: "Data Transformation" },
              { name: "Serving Data" },
            ]
          }
        ]
      },
      {
        name: "Chapter 2: Setting Up Your Data Engineering Environment",
        subchapters: [
          {
            name: "2.1: Getting Started with Docker",
            topics: [
              { name: "Installing Docker Desktop" },
              { name: "Key Docker Commands (`run`, `ps`, `images`)" },
              { name: "Understanding Dockerfiles" },
            ]
          },
          {
            name: "2.2: Running Apache Spark with Docker",
            topics: [
              { name: "Pulling the Apache Spark Image" },
              { name: "Running a Spark Container" },
              { name: "Accessing the Spark UI" },
            ]
          }
        ]
      },
      {
        name: "Chapter 3: Data Ingestion and Extraction",
        subchapters: [
          {
            name: "3.1: Reading Data with PySpark",
            topics: [
              { name: "Reading from CSV Files" },
              { name: "Reading from JSON Files" },
              { name: "Reading from Parquet Files" },
            ]
          },
          {
            name: "3.2: Connecting to Databases",
            topics: [
              { name: "Ingesting Data from PostgreSQL with JDBC" },
              { name: "Ingesting Data from MySQL with JDBC" },
            ]
          }
        ]
      },
      {
        name: "Chapter 4: Data Transformation with PySpark",
        subchapters: [
          {
            name: "4.1: Core DataFrame Operations",
            topics: [
              { name: "Selecting and Dropping Columns" },
              { name: "Filtering Data with `where`" },
              { name: "Sorting and Ordering Data" },
            ]
          },
          {
            name: "4.2: Cleaning and Aggregating Data",
            topics: [
              { name: "Handling Null Values" },
              { name: "Removing Duplicate Records" },
              { name: "Grouping and Aggregating Data (`groupBy`)" },
            ]
          }
        ]
      },
      {
        name: "Chapter 5: Loading Data into a Data Warehouse",
        subchapters: [
          {
            name: "5.1: Data Warehouse Concepts",
            topics: [
              { name: "Understanding Star and Snowflake Schemas" },
              { name: "Fact vs. Dimension Tables" },
            ]
          },
          {
            name: "5.2: Loading Data",
            topics: [
              { name: "Writing Transformed Data to Parquet" },
              { name: "Loading Data into a Target Database" },
            ]
          }
        ]
      },
    ]
  },
  {
    name: "App Development",
    chapters: [
      {
        name: "Chapter 1: Introduction to Modern App Development",
        subchapters: [
          {
            name: "1.1: Core Concepts",
            topics: [
              { name: "Frontend vs. Backend Development" },
              { name: "The Role of JavaScript and Node.js" },
              { name: "Introduction to the MERN Stack" },
            ]
          }
        ]
      },
      {
        name: "Chapter 2: Setting Up Your Development Environment",
        subchapters: [
          {
            name: "2.1: Essential Tools",
            topics: [
              { name: "Installing Visual Studio Code" },
              { name: "Installing Node.js and npm" },
              { name: "Your First React App with Vite" },
            ]
          }
        ]
      },
      {
        name: "Chapter 3: Building User Interfaces with React",
        subchapters: [
          {
            name: "3.1: React Fundamentals",
            topics: [
              { name: "Understanding Components and JSX" },
              { name: "Passing Data with Props" },
              { name: "Handling Events with `onClick`" },
            ]
          },
          {
            name: "3.2: Styling and State",
            topics: [
              { name: "Styling React Components with CSS" },
              { name: "Managing Component State with `useState`" },
            ]
          }
        ]
      },
      {
        name: "Chapter 4: Creating a Backend with Node.js and Express",
        subchapters: [
          {
            name: "4.1: Backend Setup",
            topics: [
              { name: "Initializing a Node.js Project" },
              { name: "Setting up a Basic Express Server" },
            ]
          },
          {
            name: "4.2: Building a REST API",
            topics: [
              { name: "Creating `GET` and `POST` Endpoints" },
              { name: "Handling JSON Data" },
            ]
          }
        ]
      },
      {
        name: "Chapter 5: Connecting Frontend to Backend",
        subchapters: [
          {
            name: "5.1: Making API Calls from React",
            topics: [
              { name: "Using the `fetch` API" },
              { name: "Handling Side Effects with `useEffect`" },
              { name: "Displaying Backend Data in the UI" },
              { name: "Submitting Form Data to the Backend" },
            ]
          }
        ]
      },
      {
        name: "Chapter 6: Publishing Your App for Free",
        subchapters: [
          {
            name: "6.1: Deployment with Vercel",
            topics: [
              { name: "Creating a Vercel Account" },
              { name: "Connecting Your GitHub Repository" },
              { name: "Deploying Your React App" },
              { name: "Understanding Continuous Deployment" },
            ]
          }
        ]
      }
    ]
  },
  {
    name: "API Integration",
    chapters: [
      {
        name: "Chapter 1: Introduction to APIs",
        subchapters: [
          {
            name: "1.1: Core Concepts",
            topics: [
              { name: "What is an API?" },
              { name: "Understanding REST vs. GraphQL" },
              { name: "Common Terminology (Endpoint, Request, Response, Status Codes)" },
            ]
          }
        ]
      },
      {
        name: "Chapter 2: Essential Tools for API Integration",
        subchapters: [
          {
            name: "2.1: Getting Started with Postman",
            topics: [
              { name: "Installing Postman" },
              { name: "Understanding the Postman Interface" },
              { name: "Making Your First `GET` Request" },
            ]
          }
        ]
      },
      {
        name: "Chapter 3: Working with REST APIs in Postman",
        subchapters: [
          {
            name: "3.1: HTTP Methods in Practice",
            topics: [
              { name: "Making `POST` Requests to Create Data" },
              { name: "Using `PUT` and `PATCH` to Update Data" },
              { name: "Using `DELETE` to Remove Data" },
            ]
          },
          {
            name: "3.2: Working with Parameters",
            topics: [
              { name: "Using Path and Query Parameters" },
              { name: "Sending Data in the Request Body" },
            ]
          }
        ]
      },
      {
        name: "Chapter 4: Authentication and Automation",
        subchapters: [
          {
            name: "4.1: Authentication Methods",
            topics: [
              { name: "Authenticating Requests with API Keys" },
              { name: "Using Bearer Tokens for Authorization" },
            ]
          },
          {
            name: "4.2: Automating with Postman",
            topics: [
              { name: "Organizing Requests in Collections" },
              { name: "Using Variables and Environments" },
              { name: "Writing Basic API Tests in Postman" },
            ]
          }
        ]
      },
      {
        name: "Chapter 5: Integrating APIs in a Frontend App",
        subchapters: [
          {
            name: "5.1: Fetching Data in JavaScript",
            topics: [
              { name: "Using the `fetch` API to Call a REST API" },
              { name: "Handling Asynchronous Operations with `async/await`" },
              { name: "Displaying API Data in a Simple Web Page" },
            ]
          }
        ]
      }
    ]
  }
];
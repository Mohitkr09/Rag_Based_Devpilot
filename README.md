# 🚀 Devpilot – AI-Powered Developer Assistant

An AI-powered developer assistant that leverages Retrieval-Augmented Generation (RAG) and OpenAI to provide context-aware answers based on project content. Devpilot combines a modern web interface with a secure backend to help developers interact with and understand their codebase more efficiently.

## ✨ Features

- 🤖 **AI-Powered Chat** – Generate context-aware responses using OpenAI.
- 🔍 **Retrieval-Augmented Generation (RAG)** – Ground responses in relevant project content retrieved from indexed documents.
- 📂 **Document Indexing** – Support project-content indexing for retrieval workflows.
- 🔐 **GitHub OAuth2 Authentication** – Enable secure sign-in through GitHub.
- ⚙️ **RESTful Backend** – Manage application workflows and data through Spring Boot services.
- 🗄️ **Database Integration** – Persist application data using PostgreSQL and Hibernate.
- 💻 **Modern User Interface** – Responsive, developer-focused frontend built with Next.js and Tailwind CSS.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, Tailwind CSS |
| Backend | Java, Spring Boot |
| ORM | Hibernate, Spring Data JPA |
| Database | PostgreSQL |
| AI / LLM | OpenAI |
| AI Architecture | Retrieval-Augmented Generation (RAG) |
| Authentication | GitHub OAuth2 |
| Build Tool | Maven |
| API Communication | REST APIs |

## 🏗️ Architecture

```text
                 ┌─────────────────────────┐
                 │      Developer/User     │
                 └────────────┬────────────┘
                              │
                              ▼
                 ┌─────────────────────────┐
                 │ Next.js + React +       │
                 │ Tailwind CSS Frontend   │
                 └────────────┬────────────┘
                              │ REST APIs
                              ▼
                 ┌─────────────────────────┐
                 │ Java + Spring Boot      │
                 │ Backend Services        │
                 └────────────┬────────────┘
                              │
                  ┌───────────┴───────────┐
                  ▼                       ▼
       ┌──────────────────┐    ┌──────────────────┐
       │ RAG + OpenAI     │    │ Hibernate +      │
       │ Context Retrieval│    │ PostgreSQL       │
       └──────────────────┘    └──────────────────┘
```

## 🔄 How It Works

1. **Authentication:** Users authenticate through GitHub OAuth2.
2. **Content Indexing:** Relevant project documents are processed and indexed for retrieval.
3. **Query Processing:** The user submits a question through the chat interface.
4. **Context Retrieval:** The RAG workflow retrieves relevant project information.
5. **AI Response Generation:** OpenAI uses the question and retrieved context to generate a relevant response.
6. **Data Management:** Backend services use Hibernate and PostgreSQL for supported persistence operations.

## 📁 Project Structure

The exact directory structure may vary depending on your implementation.

```text
Devpilot/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── devpilot/
│   │       │       └── backend/
│   │       └── resources/
│   │           └── application.properties
│   ├── pom.xml
│   └── mvnw.cmd
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── public/
│   └── package.json
│
└── README.md
```

> Note: Adjust the frontend folder name and directory tree to match your actual repository.

## ⚙️ Getting Started

### Prerequisites

Install the following before running the application:

- Java Development Kit (JDK) compatible with your Spring Boot configuration
- Node.js and npm
- PostgreSQL
- Git
- OpenAI API key
- GitHub OAuth application credentials

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Devpilot
```

Replace the repository URL with your actual GitHub repository URL.

### 2. Configure PostgreSQL

Create a PostgreSQL database named `devpilot`.

```sql
CREATE DATABASE devpilot;
```

### 3. Configure Backend Environment Variables

Set the required environment variables before starting the backend.

**Windows PowerShell:**

```powershell
$env:DB_PASSWORD = Read-Host "PostgreSQL password"
$env:OPENAI_API_KEY = Read-Host "OpenAI API key"
$env:GITHUB_CLIENT_ID = Read-Host "GitHub OAuth client ID"
$env:GITHUB_CLIENT_SECRET = Read-Host "GitHub OAuth client secret"
$env:TOKEN_ENCRYPTOR_PASSWORD = Read-Host "Token encryption password"
$env:TOKEN_ENCRYPTOR_SALT = Read-Host "Token encryption salt"
```

Use the existing token-encryption password and salt if previously configured. Keep them secure and stable if stored tokens depend on them.

Configure your GitHub OAuth application's callback URL to match the callback path and port configured by your backend. For a standard Spring Security GitHub OAuth2 setup, the callback path is commonly:

```text
http://localhost:8080/login/oauth2/code/github
```

### 4. Configure `application.properties`

In `backend/src/main/resources/application.properties`, configure the database and environment-variable references:

```properties
spring.application.name=backend

spring.datasource.url=jdbc:postgresql://localhost:5432/devpilot
spring.datasource.username=postgres
spring.datasource.password=${DB_PASSWORD}
spring.datasource.driver-class-name=org.postgresql.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.open-in-view=false

spring.ai.openai.api-key=${OPENAI_API_KEY}
spring.ai.openai.embedding.model=text-embedding-3-small

spring.security.oauth2.client.registration.github.client-id=${GITHUB_CLIENT_ID}
spring.security.oauth2.client.registration.github.client-secret=${GITHUB_CLIENT_SECRET}
spring.security.oauth2.client.registration.github.scope=read:user,repo
spring.security.oauth2.client.provider.github.user-name-attribute=id

server.servlet.session.cookie.name=DEVPILOT_SESSION
server.servlet.session.cookie.http-only=true
server.servlet.session.cookie.same-site=lax
server.servlet.session.timeout=7d

app.frontend-url=${FRONTEND_URL:http://localhost:3000}
app.cors.allowed-origins=${CORS_ALLOWED_ORIGINS:http://localhost:3000,http://localhost:5173}

app.token-encryptor-password=${TOKEN_ENCRYPTOR_PASSWORD}
app.token-encryptor-salt=${TOKEN_ENCRYPTOR_SALT}

app.indexing.max-file-bytes=102400
```

Ensure any additional configuration required by your application is also present. Never commit real API keys, passwords, or OAuth secrets to GitHub.

### 5. Run the Backend

Open a terminal in the `backend` directory.

**Windows:**

```powershell
.\mvnw.cmd spring-boot:run
```

The backend will start on the configured server port, typically `8080` unless overridden.

### 6. Run the Frontend

Open another terminal in the actual frontend directory.

```bash
npm install
npm run dev
```

Open the URL printed by Next.js, typically:

```text
http://localhost:3000
```

## 🔐 Security Notes

- Keep API keys and OAuth credentials in environment variables.
- Never commit `.env` files or credentials to version control.
- Use HTTPS and secure cookie settings in production.
- Restrict CORS origins to trusted frontend domains.
- Use appropriate database permissions and production migration practices.
- Keep token-encryption credentials secure and backed up.

## 🚧 Future Improvements

- Support additional repository and document formats.
- Improve retrieval relevance with more advanced chunking and ranking.
- Add conversation history and persistent chat sessions.
- Introduce automated backend and frontend tests.
- Add Docker-based development and deployment.
- Improve observability, logging, and error handling.

## 🎯 Project Goal

Devpilot aims to make software development more efficient by combining AI-powered assistance with project-specific context. By integrating RAG, OpenAI, Spring Boot, and a modern Next.js interface, the project explores how developers can access relevant technical information through a conversational workflow.

## 👨‍💻 Author

**Mohit Kumar**

- GitHub: [Mohitkr09](https://github.com/Mohitkr09)

---

⭐ If you find this project interesting, consider starring the repository!

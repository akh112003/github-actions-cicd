# Automate Code Deployment Using CI/CD Pipeline
### GitHub Actions | Node.js | Docker | Docker Hub

## 1. Project Overview

This project demonstrates the implementation of an automated CI/CD (Continuous Integration and Continuous Delivery) pipeline using GitHub Actions.

The objective is to automate the process of testing a Node.js web application, building a Docker image, and publishing the image to Docker Hub whenever new code is pushed to the `main` branch of the GitHub repository.

The pipeline eliminates repetitive manual operations and ensures that only successfully tested applications are packaged and published.

## 2. Project Objectives

- Develop a sample web application using Node.js.
- Implement automated testing.
- Containerize the application using Docker.
- Configure GitHub Actions for CI/CD automation.
- Automate Docker image building and publishing.
- Integrate Docker Hub for image storage.
- Trigger the pipeline automatically whenever code is pushed to the main branch.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Ubuntu | Development environment |
| Node.js | Application development |
| npm | Package management and test execution |
| Git | Version control |
| GitHub | Source code management |
| GitHub Actions | CI/CD automation |
| YAML | Workflow configuration |
| Docker | Application containerization |
| Docker Hub | Docker image registry |

## 4. Project Architecture

The project follows this automated workflow:

```text
          Developer
              |
              v
       Write Application Code
              |
              v
       Push Code to GitHub
              |
              v
        GitHub Repository
              |
              v
        GitHub Actions
              |
              v
       Test Application Job
              |
       Checkout Repository
              |
       Setup Node.js
              |
       Install Dependencies
              |
          Run Tests
              |
         Tests Pass?
              |
              v
       Docker Deployment Job
              |
       Checkout Repository
              |
       Login to Docker Hub
              |
       Build Docker Image
              |
       Push Image to Docker Hub
              |
              v
          Docker Hub
              |
              v
       Pull Image to Ubuntu
              |
              v
       Run Docker Container
              |
              v
       Application Running
```

## 5. Project Structure

```text
github-actions-cicd/
│
├── .github/
│   └── workflows/
│       └── main.yml
│
├── src/
│   └── app.js
│
├── tests/
│   └── app.test.js
│
├── Dockerfile
│
├── package.json
│
├── package-lock.json
│
├── .gitignore
│
└── README.md
```

### File Description

- `src/app.js` - Contains the Node.js HTTP web application.
- `tests/app.test.js` - Contains automated application tests.
- `Dockerfile` - Defines instructions for building the Docker image.
- `package.json` - Contains project information and npm scripts.
- `package-lock.json` - Locks dependency versions for consistent installation.
- `.github/workflows/main.yml` - Defines the GitHub Actions CI/CD pipeline.
- `.gitignore` - Specifies files that Git should ignore.
- `README.md` - Project documentation.

## 6. Application Development

A sample Node.js HTTP server was developed using the built-in HTTP module.

The application provides two endpoints:

| Endpoint | Description |
|---|---|
| `/` | Returns the application welcome message |
| `/health` | Returns the application health status |

### Run the application locally

```bash
npm install
node src/app.js
```

The application runs on port `3000`.

Test the endpoints:

```bash
curl http://localhost:3000
```

```bash
curl http://localhost:3000/health
```

## 7. Automated Testing

Node.js built-in test runner (`node:test`) was used to implement automated tests.

The project includes two test cases:

1. Verify that the application returns the correct welcome message.
2. Verify that the health endpoint returns a healthy status.

Execute the tests using:

```bash
npm test
```

### Test Results

- Total tests: 2
- Passed: 2
- Failed: 0

The deployment job depends on the successful completion of the testing job.

## 8. Docker Containerization

The application was containerized using Docker.

The Dockerfile uses the Node.js Alpine base image.

### Build Docker Image

```bash
docker build -t github-actions-cicd:v1 .
```

### Run Docker Container

```bash
docker run -d \
--name cicd-demo \
-p 3000:3000 \
github-actions-cicd:v1
```

### Verify Container

```bash
docker ps
```

### Test Application

```bash
curl http://localhost:3000
```

```bash
curl http://localhost:3000/health
```

## 9. GitHub Actions CI/CD Pipeline

The workflow is configured in:

`.github/workflows/main.yml`

The pipeline is triggered whenever code is pushed to the `main` branch.

### Pipeline Jobs

**Job 1: Test Application**

- Checkout the GitHub repository.
- Set up Node.js.
- Install dependencies using `npm ci`.
- Execute automated tests using `npm test`.

**Job 2: Build and Push Docker Image**

- Wait for the testing job to succeed.
- Checkout the repository.
- Authenticate with Docker Hub.
- Build the Docker image.
- Push the Docker image to Docker Hub.

The `needs: test` configuration ensures that the deployment job runs only after successful testing.

## 10. GitHub Secrets Configuration

Docker Hub authentication credentials are securely stored using GitHub Repository Secrets.

The following secrets were configured:

| Secret Name | Purpose |
|---|---|
| `DOCKERHUB_USERNAME` | Docker Hub username |
| `DOCKERHUB_TOKEN` | Docker Hub personal access token |

These secrets allow GitHub Actions to authenticate with Docker Hub without exposing credentials in the workflow configuration.

## 11. Docker Hub Integration

The successfully built Docker image is published to Docker Hub.

**Docker Hub Repository:**

https://hub.docker.com/r/akh11/github-actions-cicd

### Published Image Tags

```text
akh11/github-actions-cicd:latest
```

The pipeline also publishes a second image tag using the Git commit SHA for version identification.

### Pull Docker Image

```bash
docker pull akh11/github-actions-cicd:latest
```

### Run Downloaded Image

```bash
docker run -d \
--name cicd-production \
-p 3000:3000 \
akh11/github-actions-cicd:latest
```

### Verify Deployment

```bash
docker ps
```

Test the application:

```bash
curl http://localhost:3000
```

```bash
curl http://localhost:3000/health
```

The downloaded Docker image was successfully executed on the Ubuntu environment.

## 12. Final Pipeline Execution Results

The GitHub Actions workflow executed successfully.

| Pipeline Component | Result |
|---|---|
| GitHub push trigger | Successful |
| Repository checkout | Successful |
| Node.js setup | Successful |
| Dependency installation | Successful |
| Automated testing | Successful |
| Docker Hub authentication | Successful |
| Docker image build | Successful |
| Docker image push | Successful |
| Docker image pull | Successful |
| Container execution | Successful |

### Pipeline Execution Summary

- Workflow: Node.js CI/CD Pipeline
- Branch: main
- Total execution time: Approximately 40 seconds
- Automated tests passed: 2
- Automated tests failed: 0
- Overall pipeline status: SUCCESS

## 13. Screenshots

The following screenshots will be added as project execution evidence:

### 1. Node.js Application
<!-- Add application execution screenshot here -->

### 2. Automated Testing
<!-- Add npm test output screenshot here -->

### 3. Docker Image and Container
<!-- Add Docker image and container screenshot here -->

### 4. GitHub Repository
<!-- Add GitHub repository screenshot here -->

### 5. GitHub Actions Successful Pipeline
<!-- Add successful GitHub Actions workflow screenshot here -->

### 6. Docker Hub Repository
<!-- Add Docker Hub tags screenshot here -->

### 7. Docker Image Pull and Execution
<!-- Add Ubuntu terminal screenshot here -->

## 14. Learning Outcomes

Through this project, I gained practical experience in:

- Understanding Continuous Integration and Continuous Delivery.
- Developing a Node.js application.
- Implementing automated testing.
- Working with Git and GitHub.
- Creating GitHub Actions workflows using YAML.
- Understanding GitHub-hosted runners, jobs and steps.
- Managing credentials using GitHub Secrets.
- Building and running Docker images and containers.
- Integrating Docker Hub with GitHub Actions.
- Automating Docker image publishing.
- Verifying containerized applications in an Ubuntu environment.

## 15. Conclusion

This project successfully demonstrates an automated CI/CD pipeline using GitHub Actions, Node.js and Docker.

Whenever code is pushed to the main branch, GitHub Actions automatically installs dependencies, executes application tests, builds a Docker image and publishes the image to Docker Hub.

The published image was subsequently pulled and executed in an Ubuntu environment, confirming that the containerized application works independently of the original source environment.

This project provided practical exposure to fundamental DevOps concepts, CI/CD automation, containerization and Docker image management.

---

**Project:** Task 1 – Automate Code Deployment Using CI/CD Pipeline

**GitHub Repository:** https://github.com/akh112003/github-actions-cicd

**Docker Hub:** https://hub.docker.com/r/akh11/github-actions-cicd

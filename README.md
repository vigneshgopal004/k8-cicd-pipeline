# Kubernetes CI/CD Pipeline – Self-Managed (kubeadm)

## Project Overview
This project demonstrates a real-time CI/CD pipeline for deploying frontend and backend microservices into a **self-managed Kubernetes cluster** using industry-standard DevOps tools.

The focus of this project is **hands-on Kubernetes operations, CI/CD automation, and Helm-based deployments**, not managed cloud services.

---

## Key Objectives
- Build Docker images automatically using Jenkins
- Push images to Docker Hub
- Deploy applications to Kubernetes using Helm
- Support parameter-based deployment (frontend / backend)
- Verify deployments using Kubernetes rollout and internal testing

---

## Technology Stack
- **Jenkins** – CI/CD automation  
- **Docker & Docker Hub** – Image build and registry  
- **Kubernetes (kubeadm)** – Self-managed cluster  
- **Helm** – Application packaging and deployment  
- **Traefik** – Ingress controller (ClusterIP + IngressRoute)  
- **Flannel** – CNI networking  

---

## Kubernetes Environment (Important)
- Kubernetes installed using **kubeadm**
- Cluster runs on **EC2 instances**
- **Not EKS**
- No cloud LoadBalancer is used
- Services are exposed internally via **Traefik Ingress**
- Testing is done **from inside the cluster** using `curl` and `kubectl`

This setup is intentional to demonstrate deeper Kubernetes understanding and troubleshooting.

---

## Architecture Flow
1. Code is pushed to GitHub
2. Jenkins pipeline is triggered
3. Docker image is built
4. Image is pushed to Docker Hub
5. Helm upgrades or installs the release
6. Kubernetes performs a rolling update
7. Services are tested internally

---

## Repository Structure
k8-cicd-pipeline/
├── Jenkinsfile
├── backend/
│ ├── Dockerfile
│ ├── app/
│ └── helm/
│ └── order-service/
│ ├── Chart.yaml
│ ├── values.yaml
│ └── templates/
├── frontend/
│ ├── Dockerfile
│ ├── app/
│ └── helm/
│ └── frontend/
│ ├── Chart.yaml
│ ├── values.yaml
│ └── templates/

yaml
Copy code

---

## CI/CD Pipeline Design
- Single Jenkins pipeline
- Parameter-based execution
- User selects frontend or backend
- Same pipeline handles both services
- Image tag is currently based on **Jenkins build number** (learning setup)
- Deployment is done using `helm upgrade --install`

This avoids duplicate pipelines and reflects real CI/CD workflow patterns.

---

## Deployment Strategy
- Kubernetes **RollingUpdate** strategy
- Zero downtime during upgrades
- Old pods remain until new pods are ready
- Readiness and liveness probes enabled
- Image pull secrets handled at Kubernetes level

---

## Secrets Management
- Docker registry credentials stored as Kubernetes secrets
- Secrets referenced in Helm deployment files
- Jenkins does not store Docker credentials in pipeline code

This follows **standard Kubernetes secret management practices**.

---

## Testing & Validation
Since this is a self-managed cluster:
- Browser access is not mandatory
- Application health is verified using:
  - `kubectl rollout status`
  - `kubectl get pods`
  - Internal `curl` from cluster nodes
  - ClusterIP service access via Traefik

Successful responses confirm:
- Pod readiness
- Service networking
- Ingress routing

---

## Current Project Status
- Jenkins pipeline working
- Docker build and push successful
- Helm deployments successful
- Frontend and backend running
- Rolling updates verified
- Internal service communication validated

---

## Learning Outcome
This project helped me understand:
- Real CI/CD pipeline structure
- Differences between managed and self-managed Kubernetes
- Helm-based deployment lifecycle
- Kubernetes networking and service exposure
- Debugging pod lifecycle and rollout behavior

---

## Limitations
- Image tagging is build-number based (not immutable)
- No automated rollback strategy yet
- No monitoring or alerting stack integrated

---

## Note for Reviewers
This project intentionally uses **kubeadm instead of EKS** to demonstrate deeper Kubernetes knowledg

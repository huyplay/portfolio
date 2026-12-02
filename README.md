# Truong Dan Huy — 3D Developer Portfolio

Personal 3D developer portfolio built with **React**, **Three.js / React Three Fiber**, **Tailwind CSS**, and **Framer Motion**.

- **Author:** Truong Dan Huy
- **Education:** Software Engineering, FPT University (2023 - Present · GPA: 3.3/4)
- **Location:** Thu Duc, Ho Chi Minh
- **Email:** contact@huyplay.vn
- **GitHub:** [github.com/huyplay](https://github.com/huyplay)
- **LinkedIn:** [linkedin.com/in/huyplay](https://www.linkedin.com/in/huyplay)

## Research Publication

- **Buildability and Mutation Strength in Java Unit Test Generation: GPT-4o-mini vs EvoSuite** *(July 2026 – October 2026)*
  - Role: Team Leader & Corresponding Author (`Dan Huy Truong*`, FPT University, Ho Chi Minh City)
  - Artifact: [se-research-lab/java-test-generation-reproducibility](https://github.com/se-research-lab/java-test-generation-reproducibility)

## Cloud & CI/CD Internship Experience

- **AWS Intern — BrandTracker Project Lead** *(September 14, 2026 – December 14, 2026)*
  - Repository: [AwsStartup/brand-tracker](https://github.com/AwsStartup/brand-tracker)
  - Stack: AWS Cloud (Multi-AZ CloudFormation, ECS Fargate, CloudFront, WAF, RDS SQL Server, S3, EFS, Bedrock), GitHub Actions OIDC CI/CD, Docker, Amazon ECR, .NET 10, TypeScript/React

## Tech Stack

- React 18 & Vite 4
- Three.js (`@react-three/fiber`, `@react-three/drei`)
- Tailwind CSS & Framer Motion
- EmailJS (`@emailjs/browser`)

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

To build for production:

```bash
npm run build
```

## Optional EmailJS Environment Variables

Create `.env` (or add these as GitHub Actions secrets for production builds):

```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

## Auto-Deploy to aaPanel (GitHub Actions)

Workflow file: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

Configure these GitHub Repository Secrets (**Settings → Secrets and variables → Actions**):

- `SSH_HOST`: Server IP or domain
- `SSH_PORT`: SSH port (default `22`)
- `SSH_USER`: SSH username (e.g. `root` or deploy user with write permission to `DEPLOY_PATH`)
- `SSH_PRIVATE_KEY`: Private SSH key matching `~/.ssh/authorized_keys` on the VPS
- `DEPLOY_PATH`: Website root directory on aaPanel (e.g. `/www/wwwroot/huyplay.vn`)

> Based on the 3D portfolio template by [adrianhajdin/project_3D_developer_portfolio](https://github.com/adrianhajdin/project_3D_developer_portfolio).

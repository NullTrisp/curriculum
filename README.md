This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

### Git hooks

Install dependencies and enable the versioned hooks once per clone.

```bash
npm ci
git config --local core.hooksPath .githooks
```

The pre-commit hook checks staged changes for whitespace errors and conflict markers, then runs ESLint on staged JavaScript and TypeScript files. ESLint errors block the commit. Warnings are printed for review. The hook reads file contents from the Git index, so unstaged edits stay out of the check.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## CI/CD on GitHub and Cloud Run

GitHub Actions runs lint, the production build, the SonarQube Cloud quality gate, and Trivy on pushes to `master` and pull requests targeting `master`. To run SonarQube Cloud on changes from a fork, a maintainer must review the changes and open a pull request from a branch in this repository.

- **Pull requests** run Trivy after SonarQube passes. Trivy compares the PR head and base commits with the same vulnerability database and blocks new high or critical vulnerabilities and any detected secret.
- **Pushes to `master` and the daily scan** report vulnerabilities at every severity and retain the full vulnerability report as the `trivy-vulnerabilities` artifact. Trivy blocks any high or critical vulnerability or detected secret.

Blocking findings appear in GitHub Actions annotations with the affected file, advisory or secret rule, and the installed and fixed versions when applicable. The run summary contains a findings table. Secret findings show the rule and location.

### GitHub

1. Import `NullTrisp/curriculum` into your SonarQube Cloud organization. Set `master` as the project's main branch and select CI-based analysis under **Administration → Analysis Method**. [SonarQube Cloud setup for GitHub](https://docs.sonarsource.com/sonarqube-cloud/getting-started/github)
2. Create a GitHub App for Release Please. Grant it read and write access to **Contents**, **Issues**, and **Pull requests**, then install it on `curriculum`. [GitHub Apps in Actions](https://github.com/actions/create-github-app-token)
3. Add the repository secrets and variables under **Settings → Secrets and variables → Actions**.

   | Type | Name | Value |
   | --- | --- | --- |
   | Secret | `SONAR_TOKEN` | SonarQube Cloud analysis token |
   | Secret | `RELEASE_PLEASE_APP_PRIVATE_KEY` | GitHub App private key in PEM format |
   | Variable | `SONAR_ORGANIZATION` | SonarQube Cloud organization key |
   | Variable | `SONAR_PROJECT_KEY` | SonarQube Cloud project key |
   | Variable | `RELEASE_PLEASE_APP_CLIENT_ID` | GitHub App client ID |

4. Under **Settings → Environments**, create `production`, restrict deployments to `master`, and add `GCP_WORKLOAD_IDENTITY_PROVIDER` and `GCP_DEPLOY_SERVICE_ACCOUNT` as environment variables. Use the full provider resource name and the service account email address.
5. Once **PR merge gate** passes on a pull request, enable a ruleset for `master` under **Settings → Rules → Rulesets**. Require a pull request, block force pushes and branch deletion, and require the **PR merge gate** check with the branch up to date before merging. Set required approvals to zero if you are the sole maintainer. Private repositories need a GitHub plan that supports rulesets. [GitHub rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)

### Google Cloud

Production and pull request previews run in `curriculum-483921` in `europe-west1`. Production uses the `curriculum` service and Artifact Registry repository. Previews use `curriculum-pr-<number>` services and the `curriculum-previews` repository.

Create a production Workload Identity pool and configure an OIDC provider for `https://token.actions.githubusercontent.com` with the mappings `google.subject=assertion.sub` and `attribute.repository_id=assertion.repository_id`. Apply the following condition to the provider.

```text
assertion.repository_id == '1131864390' &&
assertion.ref == 'refs/heads/master' &&
assertion.event_name == 'push' &&
assertion.workflow_ref == 'NullTrisp/curriculum/.github/workflows/ci.yml@refs/heads/master'
```

Grant `roles/iam.workloadIdentityUser` on the deployment service account to `principalSet://iam.googleapis.com/projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL_ID/attribute.repository_id/1131864390`. Grant the deployment account `roles/artifactregistry.writer` on the `curriculum` Artifact Registry repository, `roles/run.developer` on the `curriculum` Cloud Run service in `europe-west1`, and `roles/iam.serviceAccountUser` on the service's runtime account. [Workload Identity Federation](https://cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines) · [Cloud Run permissions](https://cloud.google.com/run/docs/reference/iam/roles)

If a Cloud Build trigger deploys on push, disable it before enabling releases to avoid competing deployments to the same service.

### Releases

Use Conventional Commits. If you squash merge, use a prefix such as `feat: ...` or `fix: ...` in the pull request title. When CI passes on `master`, Release Please opens or updates its pull request. Merging it builds an image from the tagged commit, pushes it to Artifact Registry, and deploys it by digest. GitHub publishes the release once Cloud Run confirms the deployment. If deployment fails, the release stays in draft and you can rerun the workflow on `master`. [Release Please](https://github.com/googleapis/release-please-action)

### Pull request previews on Cloud Run

Create the `deploy-preview` label in GitHub. Use it on open pull requests targeting `master` from branches in `curriculum`.

| Pull request action | Result |
| --- | --- |
| Add `deploy-preview` | Build an image from the latest pull request commit and deploy it to `curriculum-pr-<number>`. Once Cloud Run reports the service ready, post a comment with the link and short commit SHA. |
| Push commits while the label is active | Update the same service and edit the comment with the commit now serving traffic. GitHub Actions reports any build or deployment failure. |
| Remove `deploy-preview`, close, or merge the pull request | Delete the service. Remove the preview comment once service deletion succeeds or Cloud Run confirms the service is already absent. |

Each pull request gets one bot comment, identified by a hidden marker. The workflow processes one operation at a time per pull request and checks the label, pull request status, and latest commit before deploying and again before posting the comment. If someone removes the label or closes the pull request during deployment, the workflow deletes the service. [GitHub Actions events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows) · [Pull request comments](https://docs.github.com/en/rest/issues/comments)

The build job has read access to the repository. The deployment job uses scripts from `master`, publishes the image to Artifact Registry, and manages the service and comment. Preview services use Identity-Aware Proxy (IAP) so authorized reviewers can open the links with their Google accounts. [Manage Cloud Run services](https://cloud.google.com/run/docs/managing/services) · [IAP for Cloud Run](https://cloud.google.com/run/docs/securing/identity-aware-proxy-cloud-run)

#### Preview setup

1. In `curriculum-483921`, enable the IAP API and create the Docker repository `curriculum-previews` in `europe-west1`.
2. Create dedicated preview deployer and runtime service accounts in `curriculum-483921`. Grant the deployer `roles/artifactregistry.writer` on `curriculum-previews` and `roles/iam.serviceAccountUser` on the preview runtime account. The preview app runs with that runtime account.
3. Before granting Cloud Run permissions, create the Resource Manager tag `curriculum-stage=production` and attach it to the `curriculum` Cloud Run service. On the project IAM page, grant the preview deployer `roles/run.admin` with the condition below. Use the numeric project number for `PROJECT_NUMBER`. This lets the deployer create and manage preview services while excluding production-tagged services from the grant. [Cloud Run resource tags](https://cloud.google.com/run/docs/configuring/tags) · [IAM tag conditions](https://cloud.google.com/iam/docs/tags-access-control)

   ```text
   !resource.matchTag('PROJECT_NUMBER/curriculum-stage', 'production')
   ```

   In Policy Troubleshooter, check that the preview deployer lacks `run.services.update`, `run.services.delete`, and `run.services.setIamPolicy` on `curriculum`. [Policy Troubleshooter](https://cloud.google.com/policy-intelligence/docs/troubleshoot-access)

4. Configure IAP and its OAuth client for the reviewers' account types. Provision the project's IAP service agent and grant the reviewers `roles/iap.httpsResourceAccessor` in the project. The workflow grants the IAP agent `roles/run.invoker` on each preview service. [IAP and OAuth setup](https://cloud.google.com/run/docs/securing/identity-aware-proxy-cloud-run)
5. Create a second Workload Identity pool for previews in `curriculum-483921` and add a GitHub OIDC provider. Use the production attribute mappings and grant `roles/iam.workloadIdentityUser` on the preview deployment account to `principalSet://iam.googleapis.com/projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/PREVIEW_POOL_ID/attribute.repository_id/1131864390`. Apply the following condition to the provider.

   ```text
   assertion.repository_id == '1131864390' &&
   assertion.ref == 'refs/heads/master' &&
   assertion.event_name == 'pull_request_target' &&
   assertion.environment == 'preview' &&
   assertion.workflow_ref == 'NullTrisp/curriculum/.github/workflows/preview-cloud-run.yml@refs/heads/master'
   ```

6. Create the `preview` environment in GitHub, restrict deployments to `master`, and add the following environment variables.

   | Variable | Value |
   | --- | --- |
   | `GCP_PREVIEW_RUNTIME_SERVICE_ACCOUNT` | Preview runtime service account email address |
   | `GCP_WORKLOAD_IDENTITY_PROVIDER` | Full resource name of the preview OIDC provider |
   | `GCP_DEPLOY_SERVICE_ACCOUNT` | Preview deployment service account email address |

The workflow becomes available once merged into `master`. To test it, add `deploy-preview` to an open pull request, verify the preview, and remove the label when finished.

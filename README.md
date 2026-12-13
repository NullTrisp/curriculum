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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## CI/CD en GitHub y Cloud Run

GitHub Actions ejecuta lint, build, el Quality Gate de SonarQube Cloud y Trivy en `master` y en los PRs hacia `master`. Trivy bloquea vulnerabilidades nuevas de severidad alta o crítica en los PRs y cualquier vulnerabilidad alta o crítica en `master`. También bloquea los secretos detectados en ambos casos y repite el análisis de `master` una vez al día. Para ejecutar SonarQube Cloud en un PR procedente de un fork, un mantenedor debe revisar los cambios y abrir el PR desde una rama del repositorio.

### GitHub

1. Importa `NullTrisp/curriculum` en la organización de SonarQube Cloud. Comprueba que `master` sea la rama principal del proyecto y selecciona el análisis mediante CI en **Administration → Analysis Method**. [Configuración de GitHub en SonarQube Cloud](https://docs.sonarsource.com/sonarqube-cloud/getting-started/github)
2. Crea una GitHub App para Release Please. Concédele **Contents**, **Issues** y **Pull requests** con permiso de lectura y escritura, e instálala en `curriculum`. [GitHub Apps en Actions](https://github.com/actions/create-github-app-token)
3. En **Settings → Secrets and variables → Actions**, crea los secretos y variables del repositorio.

   | Tipo | Nombre | Valor |
   | --- | --- | --- |
   | Secreto | `SONAR_TOKEN` | Token de análisis de SonarQube Cloud |
   | Secreto | `RELEASE_PLEASE_APP_PRIVATE_KEY` | Clave privada PEM de la GitHub App |
   | Variable | `SONAR_ORGANIZATION` | Clave de la organización en SonarQube Cloud |
   | Variable | `SONAR_PROJECT_KEY` | Clave del proyecto en SonarQube Cloud |
   | Variable | `RELEASE_PLEASE_APP_CLIENT_ID` | Client ID de la GitHub App |

4. En **Settings → Environments**, crea `production`, limita los despliegues a la rama `master` y guarda `GCP_WORKLOAD_IDENTITY_PROVIDER` y `GCP_DEPLOY_SERVICE_ACCOUNT` como variables del entorno. Usa el nombre completo del proveedor y el correo de la cuenta de servicio.
5. Después del primer PR con el check en verde, activa un ruleset para `master` en **Settings → Rules → Rulesets**. Exige PR, bloquea el force push y el borrado, y exige el status check **PR merge gate** de GitHub Actions con la rama actualizada antes de hacer merge. Si eres el único mantenedor, deja las aprobaciones obligatorias en cero. GitHub requiere un plan compatible con rulesets en repositorios privados. [Rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)

### Google Cloud

El despliegue usa Workload Identity Federation en `curriculum-483921`. Configura un proveedor OIDC para `https://token.actions.githubusercontent.com` con los mapeos `google.subject=assertion.sub` y `attribute.repository_id=assertion.repository_id`. Aplica esta condición al proveedor.

```text
assertion.repository_id == '1131864390' &&
assertion.ref == 'refs/heads/master' &&
assertion.event_name == 'push' &&
assertion.workflow_ref == 'NullTrisp/curriculum/.github/workflows/ci.yml@refs/heads/master'
```

Concede `roles/iam.workloadIdentityUser` en la cuenta de despliegue al principal `principalSet://iam.googleapis.com/projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL_ID/attribute.repository_id/1131864390`. La cuenta necesita `roles/artifactregistry.writer` sobre el repositorio `curriculum` de Artifact Registry, `roles/run.developer` sobre el servicio de Cloud Run `curriculum` en `europe-west1` y `roles/iam.serviceAccountUser` sobre la cuenta de ejecución de ese servicio. [Workload Identity Federation](https://cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines) · [Permisos de Cloud Run](https://cloud.google.com/run/docs/reference/iam/roles)

Si existe un trigger de Cloud Build que despliega al hacer push, desactívalo antes de habilitar los releases para evitar despliegues paralelos al mismo servicio.

### Publicación

Usa Conventional Commits, por ejemplo `feat: ...` o `fix: ...` en el título si haces squash merge. Tras pasar el CI de `master`, Release Please abre o actualiza su PR. Al fusionarlo, el workflow construye la imagen desde el commit etiquetado, la sube a Artifact Registry y despliega por digest. GitHub publica el release cuando Cloud Run confirma el despliegue. Si falla el despliegue, el release queda en borrador y puedes reintentar el run de `master`. [Release Please](https://github.com/googleapis/release-please-action)

### Preview de PR en Cloud Run

Crea la etiqueta `deploy-preview` en GitHub. Se aplicará a PRs abiertos hacia `master` desde ramas de `curriculum`.

| Acción en el PR | Resultado |
| --- | --- |
| Añadir `deploy-preview` | Construir una imagen desde el último commit del PR y desplegarla en el servicio `curriculum-pr-<número>`. Cuando Cloud Run confirme que está listo, publicar un comentario con el enlace y el SHA corto desplegado. |
| Subir commits con la etiqueta activa | Actualizar el mismo servicio y editar el comentario con el commit que pasó a servirse. Si falla el build o el despliegue, GitHub Actions muestra el error. |
| Quitar `deploy-preview`, cerrar o fusionar el PR | Eliminar el servicio. Una vez confirmada la eliminación, borrar el comentario de la preview. Si el servicio ya no existe, completar la retirada del comentario igualmente. |

Cada PR tendrá un solo comentario del bot, identificado mediante un marcador interno. Las operaciones de un mismo PR se ejecutarán en serie. Antes de desplegar y antes de publicar el comentario, el workflow volverá a consultar la etiqueta, el estado del PR y su último commit. Si la etiqueta se retiró o el PR se cerró durante el despliegue, el workflow retirará también el servicio recién creado. [Eventos de GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows) · [Comentarios de PR](https://docs.github.com/en/rest/issues/comments)

El job de build tiene acceso de lectura al repositorio. El job de despliegue lee los scripts de `master`, publica la imagen en Artifact Registry y gestiona el servicio y el comentario. Los servicios usan Identity-Aware Proxy (IAP) para que los revisores puedan abrir los enlaces con su cuenta de Google. [Gestión de servicios de Cloud Run](https://cloud.google.com/run/docs/managing/services) · [IAP para Cloud Run](https://cloud.google.com/run/docs/securing/identity-aware-proxy-cloud-run)

#### Configuración inicial de las previews

1. Crea un proyecto de Google Cloud separado para las previews. Habilita Cloud Run, Artifact Registry, IAP, IAM Credentials y Security Token Service. Crea un repositorio Docker llamado `curriculum-previews` en `europe-west1`.
2. Crea una cuenta de despliegue con `roles/run.admin` en el proyecto de previews, `roles/artifactregistry.writer` sobre el repositorio Docker y `roles/iam.serviceAccountUser` sobre una cuenta de ejecución dedicada. La cuenta de ejecución no necesita acceso a recursos de producción.
3. Configura IAP y el cliente OAuth del proyecto según el tipo de cuentas de los revisores. Concede `roles/iap.httpsResourceAccessor` a los revisores en el proyecto de previews y `roles/run.invoker` al agente de servicio de IAP en ese proyecto. [Configuración de IAP y OAuth](https://cloud.google.com/run/docs/securing/identity-aware-proxy-cloud-run)
4. Crea un proveedor OIDC de Workload Identity Federation para GitHub en el proyecto de previews. Usa los mismos mapeos que en producción y concede `roles/iam.workloadIdentityUser` en la cuenta de despliegue al principal del repositorio `1131864390`, usando el número de proyecto y el ID del pool de previews. Aplica al proveedor esta condición.

   ```text
   assertion.repository_id == '1131864390' &&
   assertion.ref == 'refs/heads/master' &&
   assertion.event_name == 'pull_request_target' &&
   assertion.environment == 'preview' &&
   assertion.workflow_ref == 'NullTrisp/curriculum/.github/workflows/preview-cloud-run.yml@refs/heads/master'
   ```

5. Crea el entorno `preview` en GitHub y limita sus despliegues a `master`. Guarda las siguientes variables en ese entorno.

   | Variable | Valor |
   | --- | --- |
   | `GCP_PREVIEW_PROJECT_ID` | ID del proyecto de previews |
   | `GCP_PREVIEW_RUNTIME_SERVICE_ACCOUNT` | Correo de la cuenta de ejecución de los servicios |
   | `GCP_WORKLOAD_IDENTITY_PROVIDER` | Nombre completo del proveedor OIDC de previews |
   | `GCP_DEPLOY_SERVICE_ACCOUNT` | Correo de la cuenta de despliegue de previews |

El workflow estará disponible después de integrar estos cambios en `master`. Para probarlo, añade `deploy-preview` en un PR abierto y quítala al terminar.

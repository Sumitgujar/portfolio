# Architecture and evidence

## Serving paths

The hosted preview uses the static export directly. The container and Kubernetes resources offer separate hosting paths. Neither path depends on a live cluster for the interactive content.

```mermaid
flowchart TD
    A["Next.js build"] --> B["Static export"]
    B --> C["Static hosting"]
    B --> D["Nginx image"]
    D --> E["Docker Compose"]
    D --> F["Kubernetes Deployment"]
    F --> G["Two Pods"]
    H["ClusterIP Service"] --> G
```

Nginx serves static files on port 8080. The health probe checks that index.html exists. In Kubernetes, Service port 80 targets the named Pod port http. The Deployment maintains the replica count through a ReplicaSet. Readiness determines which Pods receive traffic. A Service does not send requests through the Deployment controller. Local port forwarding resolves the Service to a selected Pod.

## Browser behavior

- React hydrates the pre-rendered markup. The initial HTML includes the project summaries, contact links and navigation. Local fonts, SVG diagrams and static case data avoid per-visitor data requests.
- The terminal matches input against a fixed command list. Its history lives in the open page only. Output is illustrative. The mobile view condenses sample identifiers and columns.
- The motion preference and a manual pause control stop repeating effects. Components are selectable with native buttons. All contact actions use mailto, LinkedIn, GitHub or a direct PDF link.
- The seven-stage pipeline is a teaching example. The included CI workflow checks the build and container. Production registry promotion and cluster delivery are outside its scope.
- Repository descriptions and languages are curated in app/content.ts. No visitor depends on GitHub rate limits. Re-check links and languages before refreshing this snapshot.

## Evidence boundaries

| Work | Source and limits |
| --- | --- |
| Kubernetes | [Shop source](https://github.com/Sumitgujar/online_shop) is a supplied shop application. The local exercise uses the online-shop-app namespace, online-app Service and two replicas. The portfolio manifests deploy the portfolio itself. |
| Docker networking | [AutoClip upstream](https://github.com/zhouxiaoka/autoclip) credits the original project. Sumit integrated existing applications. The local integration is described from configuration and troubleshooting history. |
| Rift-Rewind | A proposed AWS request flow. No verified public repository, personal implementation or deployment result was available. |
| IoT | [System README](https://github.com/Sumitgujar/Ai-powered-realtime-odor-detection-system) documents sensor inputs, schema versions and explicit prediction requests. No model accuracy or deployed fleet is claimed. |
| Flask and Jenkins | [Two-tier application](https://github.com/Sumitgujar/two-tier-flask-app) contains a message submission app. The Jenkins test stage prints a placeholder. The separate portfolio CI actually runs its own export checks. |
| Command-line practice | [Learning log](https://github.com/Sumitgujar/90DaysOfDevops) documents exercises. Its title does not establish a completed 90-day program. |

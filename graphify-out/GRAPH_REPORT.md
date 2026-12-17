# Graph Report - donationalerts  (2026-09-01)

## Corpus Check
- Corpus is ~5,611 words - fits in a single context window. You may not need a graph.

## Summary
- 126 nodes · 201 edges · 12 communities (10 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11

## God Nodes (most connected - your core abstractions)
1. `RegenerateConfig()` - 11 edges
2. `DonationAlertsCentrifugoClient` - 10 edges
3. `permissions` - 7 edges
4. `mergeDonationAlertsParams()` - 7 edges
5. `stopDonationAlertsTracking()` - 7 edges
6. `DonationAlertsApi` - 6 edges
7. `startDonationAlertsTracking()` - 6 edges
8. `compilerOptions` - 6 edges
9. `pushDonation()` - 5 edges
10. `clearDonationAlertsAuth()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `startDonationAlertsTracking()` --calls--> `DonationAlertsCentrifugoClient`  [EXTRACTED]
  tracking.ts → centrifugo-client.ts
- `clearDonationAlertsAuth()` --calls--> `mergeDonationAlertsParams()`  [EXTRACTED]
  config.ts → params.ts
- `clearDonationAlertsAuth()` --calls--> `stopDonationAlertsTracking()`  [EXTRACTED]
  config.ts → tracking.ts
- `RegenerateConfig()` --calls--> `mergeDonationAlertsParams()`  [EXTRACTED]
  config.ts → params.ts
- `RegenerateConfig()` --calls--> `startDonationAlertsTracking()`  [EXTRACTED]
  config.ts → tracking.ts

## Import Cycles
- None detected.

## Communities (12 total, 2 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.17
Nodes (12): CentrifugoFrame, DonationAlertsCentrifugoClient, extractDonation(), formatError(), waitForOpen(), WsConnection, CENTRIFUGO_WS_URL, buildMessage() (+4 more)

### Community 1 - "Community 1"
Cohesion: 0.10
Nodes (20): copy-webpack-plugin, description, devDependencies, copy-webpack-plugin, @rocketman-streamkit/types, ts-loader, typescript, webpack (+12 more)

### Community 2 - "Community 2"
Cohesion: 0.10
Nodes (20): author, description, en, ru, uk, icon, id, name (+12 more)

### Community 3 - "Community 3"
Cohesion: 0.15
Nodes (12): ES2020, node_modules, @rocketman-streamkit/types/addon.d.ts, ./**/*.ts, compilerOptions, lib, noEmit, skipLibCheck (+4 more)

### Community 4 - "Community 4"
Cohesion: 0.21
Nodes (9): DonationAlertsUser, TokenResponse, API_BASE, AUTH_SERVER_LOCAL_URL, AUTH_SERVER_RU_URL, DEFAULT_API_SERVER, OAUTH_AUTHORIZE_URL, REDIRECT_URI (+1 more)

### Community 5 - "Community 5"
Cohesion: 0.25
Nodes (5): PLATFORM, ConnectionNotifyState, PLATFORM_NAME, DONATIONALERTS_CURRENCY_OPTIONS, registerDonationAlertsOverlayTriggers()

### Community 6 - "Community 6"
Cohesion: 0.52
Nodes (6): clearDonationAlertsAuth(), RegenerateConfig(), buildAuthServerSelectOptions(), resolveApiServerUrl(), buildLogoutLabel(), formatAccountLabel()

### Community 7 - "Community 7"
Cohesion: 0.47
Nodes (3): DonationAlertsApi, CLIENT_ID, mergeDonationAlertsParams()

### Community 8 - "Community 8"
Cohesion: 0.33
Nodes (5): authMessages, LangKey, LocalizedText, logoutFallback, pickLang()

### Community 9 - "Community 9"
Cohesion: 1.00
Nodes (3): notifyConnectionStatus(), startDonationAlertsTracking(), stopDonationAlertsTracking()

## Knowledge Gaps
- **50 isolated node(s):** `TokenResponse`, `WsConnection`, `CentrifugoFrame`, `AUTH_SERVER_RU_URL`, `AUTH_SERVER_LOCAL_URL` (+45 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 54 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DonationAlertsCentrifugoClient` connect `Community 0` to `Community 9`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **What connects `TokenResponse`, `WsConnection`, `CentrifugoFrame` to the rest of the system?**
  _50 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
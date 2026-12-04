# Промпты для генерации автономных Single-File HTML утилит (16 «слепых пятен»)

Единый сборник готовых технических промптов по всем 4 R&D-раундам (`Общий техно-радар`, `Networking`, `Вирусные AI-скиллы`, `Bitrix24`). Каждый промпт самодостаточен: его можно вставить в любой ИИ-агент, чтобы получить готовый автономный `.html`-файл со встроенным демо-режимом (`10-Second Aha!`) и проверкой без сборки и бэкенда.

---

## Общий инженерный контракт (применяется ко всем промптам ниже)

> **Стандарт сборки:**
> - **Один файл:** весь HTML, CSS и Vanilla JS внутри одного `.html`, без Webpack/Vite/React/Node.js и без `TODO`/заглушек.
> - **Среда `[FILE:// READY]`:** классический `<script>` (без `type="module"`), без `fetch` локальных файлов и без `SharedArrayBuffer` — утилита обязана открываться двойным кликом с диска (`file://`).
> - **Внешние зависимости:** 0 внешних CDN (чистый Vanilla JS/SVG/Canvas 2D/Web API).
> - **10-Second Aha!:** минимум 2–3 кнопки встроенных реалистичных демо-данных, которые запускаются в 1 клик.
> - **Безопасность и надёжность:** экранирование пользовательского ввода (`escHtml`), валидация битых данных, перенос тяжёлого парсинга в inline `Blob Web Worker`.

---

## Оглавление

1. **Раунд 1 — Общий техно-радар 2026**
   - [1.1 Agent Context & MCP Blast-Radius X-Ray](#11-agent-context--mcp-blast-radius-xray)
   - [1.2 Zero-RAM Model Header X-Ray (GGUF / Safetensors / ONNX)](#12-zero-ram-model-header-x-ray-gguf--safetensors--onnx) *(реализовано в `model-header-xray.html`)*
   - [1.3 SQLite B-Tree & S3 Range Readiness Inspector](#13-sqlite-b-tree--s3-range-readiness-inspector)
   - [1.4 Zero-Trust Compose & Tunnel Blast-Radius Auditor](#14-zero-trust-compose--tunnel-blast-radius-auditor)
2. **Раунд 2 — Networking**
   - [2.1 Tailscale / Headscale Policy & SSH Blast-Radius Simulator](#21-tailscale--headscale-policy--ssh-blast-radius-simulator)
   - [2.2 Proxy Route & DNS-Leak Debugger (mihomo / sing-box / dae)](#22-proxy-route--dns-leak-debugger-mihomo--sing-box--dae) *(реализовано в `proxy-route-debugger.html`)*
   - [2.3 WireGuard & Tunnel Stack Inspector (MTU + AllowedIPs)](#23-wireguard--tunnel-stack-inspector-mtu--allowedips)
   - [2.4 Zero-WASM PCAPNG & QUIC / TLS Handshake X-Ray](#24-zero-wasm-pcapng--quic--tls-handshake-x-ray)
3. **Раунд 3 — Вирусные AI-скиллы и наглядные утилиты**
   - [3.1 Caveman & Token-Shredder Diff Studio](#31-caveman--token-shredder-diff-studio) *(реализовано в `caveman-clippy-shredder.html`)*
   - [3.2 SKILL.md Chaos Simulator & State-Machine X-Ray](#32-skillmd-chaos-simulator--state-machine-x-ray)
   - [3.3 Butterfly-Effect Storyboarder (Text-to-Causal-Graph)](#33-butterfly-effect-storyboarder-text-to-causal-graph)
   - [3.4 Clippy Context Tamagotchi (Retro-OS Agent Health Monitor)](#34-clippy-context-tamagotchi-retro-os-agent-health-monitor) *(реализовано в `caveman-clippy-shredder.html`)*
4. **Раунд 4 — Bitrix24**
   - [4.1 Bitrix24 Webhook Blast-Radius Auditor & MCP Config Builder](#41-bitrix24-webhook-blast-radius-auditor--mcp-config-builder)
   - [4.2 Bitrix24 batch Dependency & $result[...] Visual Builder](#42-bitrix24-batch-dependency--result-visual-builder) *(реализовано в `b24-batch-builder.html`)*
   - [4.3 Bitrix24 .bpt Business Process X-Ray (Decompiler & Auditor)](#43-bitrix24-bpt-business-process-x-ray-decompiler--auditor)
   - [4.4 BX24 Placement & Iframe Sandbox](#44-bx24-placement--iframe-sandbox)

---

## Раунд 1 — Общий техно-радар 2026

### 1.1 Agent Context & MCP Blast-Radius X-Ray

```markdown
Собери автономный одностраничный HTML-файл `agent-context-xray.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Клиентский аудитор и профилировщик для `mcp.json`, инструкций `SKILL.md`/`AGENTS.md` и `.jsonl`-транскриптов AI-агентов (`Claude Code`, `OpenClaw`).

**Функциональные требования:**
1. **Мульти-загрузка (Drag & Drop + вставка текста):** принимает `mcp.json`, `.md` (`SKILL.md`/`AGENTS.md`) и `.jsonl` логи сессий. Потоковый разбор крупных `.jsonl` вынести в inline `Blob Web Worker`.
2. **Context Flamegraph (Canvas 2D / SVG):** интерактивная диаграмма сгорания контекстного окна по категориям (System/Skills, MCP Tool Schemas, User Prompts, Assistant Thinking/Text, Tool Calls & Outputs).
3. **Детектор аномалий и безопасности:**
   - **Retry Thrashing:** поиск N одинаковых/похожих tool calls с ошибками подряд.
   - **Tool Poisoning & Prompt Injection Scanner:** поиск скрытых zero-width / Unicode Bidi символов (`U+200B`, `U+202E` и т.п.) и инъекций в описаниях MCP-тулов и `SKILL.md`.
   - **Secret Scrubber:** поиск утечек (`AIza...`, `sk-...`, `ghp_...`, JWT, `PRIVATE KEY`) с кнопкой `Скачать обезличенный .jsonl` (замена на `[REDACTED]`).
4. **Demo-режим (10-Second Aha!):** 2 кнопки демо — (1) заражённый `mcp.json` + `SKILL.md` с Tool Poisoning, (2) `.jsonl`-сессия с retry-циклом и утёкшим токеном.
5. **UI:** тёмная высококонтрастная тема, 4 KPI-карточки, фильтруемая таблица шагов и экспорт Markdown-отчёта.
```

---

### 1.2 Zero-RAM Model Header X-Ray (`GGUF` / `Safetensors` / `ONNX`)

```markdown
Собери автономный одностраничный HTML-файл `model-header-xray.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Мгновенный Zero-RAM рентген многогигабайтных файлов нейросетей (`.gguf`, `.safetensors`, `.onnx`), читающий только бинарные заголовки через `File.prototype.slice()` без загрузки весов в оперативную память.

**Функциональные требования:**
1. **Бинарные парсеры на `DataView` + `AsyncStreamReader`:**
   - **GGUF v2/v3:** чтение KV-метаданных (с быстрым `skip` по большим массивам токенизатора) и таблицы тензоров со всеми типами квантизации (`F32`, `F16`, `BF16`, `Q2_K`–`Q8_K`, `IQ1_S`–`IQ4_XS`, `TQ1_0`/`TQ2_0`, `MXFP4`).
   - **Safetensors:** чтение 8-байтового `uint64` длины и JSON-схемы тензоров.
   - **ONNX (Protobuf, включая Opset 26 / 2-bit):** потоковый парсер `ModelProto` / `GraphProto` / `TensorProto` (`INT2`, `UINT2`, `INT4`, `FP8`, `BF16`) с прыжком через `raw_data` и сбором статистики операторов графа (подсветка рисков CPU-fallback в WebGPU EP: `CumProd`, `BitCast`, `Loop`).
2. **WebGPU & KV-Cache Fit Analyzer:** опрос `navigator.gpu.requestAdapter()` (с fallback на пресеты Chrome Default, WebGPU Spec Min, Apple M3/M4, RTX 4060/4090, Mobile 8 GB), слайдер контекста `2K–128K`, выбор типа KV-кэша (`FP16`/`Q8_0`/`Q4_0`) и выявление тензоров, превышающих `maxStorageBufferBindingSize` / `maxBufferSize`.
3. **Тепловая карта слоёв (Canvas 2D):** матрица слоёв (`EMB`, `L0..LN`, `OUT`) с цветовой кодировкой битности, тултипами и красной рамкой на bottleneck-тензорах.
4. **Demo-режим (10-Second Aha!):** 3 генератора реальных бинарных заголовков (GGUF `Llama-3.1-8B`, Safetensors `Qwen2.5-7B`, ONNX Opset 26 `Phi-4-Mini-int2`), прогоняемых через реальные парсеры.
```

---

### 1.3 SQLite B-Tree & S3 Range Readiness Inspector

```markdown
Собери автономный одностраничный HTML-файл `sqlite-btree-xray.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Побайтовый анализатор физических файлов SQLite (`.db`, `.sqlite`) без компиляции SQL-движка и WASM: визуализирует карту 4KB-страниц B-Tree и оценивает готовность базы к холодным HTTP Range / S3-запросам (в духе `Turbolite` и `sql.js-httpvfs`).

**Функциональные требования:**
1. **Потоковый бинарный парсер через `File.slice` в `Web Worker`:**
   - Чтение 100-байтового заголовка SQLite (`SQLite format 3\0`, `pageSize`, `freelist` count, encoding, WAL/rollback).
   - Сканирование заголовка каждой страницы (флаги `0x02` Interior Index, `0x05` Interior Table, `0x0a` Leaf Index, `0x0d` Leaf Table, Overflow, Freelist) и обход дерева от страницы #1 (`sqlite_schema`) с привязкой страниц к конкретным таблицам и индексам.
2. **Интерактивная карта страниц (HTML5 Canvas 60 FPS):** пиксельная матрица всех страниц файла (цвет = таблица/индекс/freelist/overflow) с зумом, тултипом при наведении и расчётом коэффициента фрагментации (Sequential Page Locality Score) и прогноза выигрыша от `VACUUM`.
3. **Симулятор S3 Range-запросов:** расчёт числа холодных HTTP Range-запросов для обхода таблицы до и после коалесценции смежных страниц (page grouping).
4. **Demo-режим (10-Second Aha!):** 2 синтетических бинарных `.sqlite` файла в памяти — (1) сильно фрагментированная БД с `freelist`-дырами и overflow-страницами, (2) компактная дефрагментированная БД после `VACUUM`.
```

---

### 1.4 Zero-Trust Compose & Tunnel Blast-Radius Auditor

```markdown
Собери автономный одностраничный HTML-файл `compose-zerotrust-auditor.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Визуальный аудитор топологии и сетевой безопасности для селф-хостеров: принимает один или несколько `docker-compose.yml` (плюс опционально `Caddyfile` / `Traefik` / `Pangolin`), строит граф связей и подсвечивает пробоины Zero-Trust контура.

**Функциональные требования:**
1. **Мульти-загрузка и встроенный YAML/Caddyfile-парсер:** Drag & Drop нескольких `.yml`/`.yaml` файлов и конфига прокси без внешних зависимостей.
2. **Аудит угроз и конфликтов:**
   - Публикация портов на `0.0.0.0` (`ports: "8080:80"`) в обход файрвола/туннеля вместо `127.0.0.1:8080:80` или `expose:`.
   - Конфликты одинаковых host-портов между несколькими `compose`-файлами.
   - Опасные монтирования (`/var/run/docker.sock`) и `privileged: true` / `network_mode: host` на контейнерах с внешним доступом.
   - Маршруты прокси без SSO/auth-middleware.
3. **Интерактивный SVG-граф топологии:** `Интернет / Туннель → Reverse Proxy → Docker-сети → Контейнеры → Тома` с подсветкой путей атаки красным.
4. **Auto-Patch:** генерация безопасного `docker-compose.yml` (перевод `0.0.0.0` портов на `127.0.0.1:` или `expose`) с копированием в 1 клик.
5. **Demo-режим (10-Second Aha!):** 2 встроенных демо-стека (опасный homelab-стек с `docker.sock` и открытыми портами + чистый Zero-Trust стек за `Pangolin`/`Caddy`).
```

---

## Раунд 2 — Networking

### 2.1 Tailscale / Headscale Policy & SSH Blast-Radius Simulator

```markdown
Собери автономный одностраничный HTML-файл `tailscale-acl-xray.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Офлайн-аудитор и симулятор достижимости для файлов политик `policy.hujson` (`Tailscale` / `Headscale`).

**Функциональные требования:**
1. **Отказоустойчивый HuJSON-парсер:** аккуратно удаляет `//` и `/* */` комментарии (не ломая URL в строках) и trailing commas с сохранением номеров строк для отчёта.
2. **Резолвер сущностей:** раскрытие `groups`, `hosts`, `tagOwners`, `autogroup:member`, `autogroup:internet`, `autogroup:nonroot`, `acls`, `grants` и правил `ssh`.
3. **Security Blast-Radius Audit:**
   - Поиск опасных правил `Tailscale SSH` (доступ к `root` без `action: "check"`, широкие `src` на `autogroup:member`).
   - Поиск открытых правил `*:*` и транзитивной эскалации прав через теги (`tagOwners`).
4. **Интерактивный симулятор и SVG-граф:** выбор «Откуда (User/Tag) → Куда (Host/Tag) : Порт» с мгновенным вердиктом `ALLOW / DENY / CHECK` и подсветкой сработавшего правила, плюс экспорт готового блока `tests` для GitOps.
5. **Demo-режим (10-Second Aha!):** 2 демо-политики (дырявая корпоративная политика с опасным SSH-доступом и эталонная Zero-Trust политика с `grants`).
```

---

### 2.2 Proxy Route & DNS-Leak Debugger (`mihomo` / `sing-box` / `dae`)

```markdown
Собери автономный одностраничный HTML-файл `proxy-route-debugger.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Офлайн-отладчик маршрутизации, детектор перекрытых (shadowed) правил и DNS-утечек для конфигов `mihomo` (YAML), `sing-box` (JSON/JSONC) и `dae` (eBPF DSL).

**Функциональные требования:**
1. **3 встроенных парсера с автоопределением формата:**
   - `mihomo`: извлечение `proxies`, `proxy-groups`, `dns` и `rules` (включая `AND`/`OR`/`NOT`, `MATCH`, `,no-resolve`).
   - `sing-box`: JSONC-парсер с сохранением `https://...` в строках, разбор `outbounds`, `dns.servers`, `route.rules` и `route.final`.
   - `dae`: балансный парсер блоков `{ ... }` (корректно различает корневой `routing {}` и вложенный `dns { routing {} }`), поддержка `pname`, `domain(...)`, `dip`/`sip`, `dport`, `l4proto`, `!`, `fallback:`.
2. **IPv4 / IPv6 `BigInt` CIDR-движок:** точная проверка `ipInCidr` и `cidrContains` до `/128`.
3. **Статический аудит:** правила после `MATCH`/`FINAL`/`fallback`, перекрытие доменов и CIDR (`DOMAIN_SHADOW`, `CIDR_SHADOW`), ловушка `IP-CIDR`/`GEOIP` без `,no-resolve` выше доменных правил (`MISSING_NO_RESOLVE`), DoH bootstrap-петли без `default-nameserver`/`domain_resolver`, необъявленные outbound-цели.
4. **Live Packet Probe, SVG-поток и Batch Test:** трассировка одного пакета (`domain`, `ip`, `port`, `tcp/udp`, `process`) с SVG-диаграммой и таблицей Rule Waterfall + массовый прогон списка адресов.
5. **Demo-режим (10-Second Aha!):** 3 реалистичных демо-конфига (`mihomo`, `sing-box`, `dae`) с типичными скрытыми ошибками.
```

---

### 2.3 WireGuard & Tunnel Stack Inspector (MTU + AllowedIPs)

```markdown
Собери автономный одностраничный HTML-файл `wireguard-stack-xray.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Инженерный рентген для набора конфигов `wg0.conf` / пиров и туннельных стеков (`WireGuard`, `Pangolin Newt`, `IPv6`, `PPPoE`, `VLAN`, `VXLAN`).

**Функциональные требования:**
1. **Мульти-парсер INI-конфигов `wg-quick`:** загрузка 1 или нескольких `.conf` файлов (Drag & Drop), валидация 44-символьных Base64-ключей с автоматическим маскированием `PrivateKey` на экране.
2. **Анализатор коллизий `AllowedIPs` (IPv4 + IPv6 `BigInt` CIDR Trie):** поиск пересечений и дублирования маршрутов между пирами по семантике Longest-Prefix-Match (кто у кого перехватывает трафик), с визуальной картой подсетей.
3. **Побайтовая анатомия MTU (SVG «матрёшка» заголовков):** интерактивные переключатели слоёв инкапсуляции (`Ethernet 1500/9000` → `802.1Q VLAN 4B` → `PPPoE 8B` → `Outer IPv4 20B / IPv6 40B` → `UDP 8B` → `WireGuard 32B` → `Inner TCP+MSS`), вычисление точного `MTU =` и генерация готовых правил `iptables`/`nftables` TCP MSS Clamping.
4. **Demo-режим (10-Second Aha!):** 2 демо-набора (`Домашний роутер PPPoE + IPv6 + 3 пира с конфликтом AllowedIPs` и `Оптимизированный Dual-Stack VPS`).
```

---

### 2.4 Zero-WASM PCAPNG & QUIC / TLS Handshake X-Ray

```markdown
Собери автономный одностраничный HTML-файл `pcap-handshake-xray.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN и без WASM, открывается двойным кликом с `file://`).

**Задача:** Сверхлёгкий анализатор сетевых дампов `.pcap` и `.pcapng` на чистом `DataView` для мгновенной диагностики L3/L4, TLS ClientHello (SNI/ALPN), QUIC Initial и TCP-аномалий.

**Функциональные требования:**
1. **Бинарный парсер в `Blob Web Worker` (через `File.slice`):**
   - Поддержка классического `PCAP` (micro/nanosecond, LE/BE) и `PCAPNG` (SHB, IDB, EPB).
   - Декодер L2 (`Ethernet`, `Linux SLL/SLL2`, `Raw IP`) → L3 (`IPv4`/`IPv6`) → L4 (`TCP`/`UDP`).
2. **Глубокий разбор рукопожатий:**
   - **TLS ClientHello:** извлечение версии TLS, `SNI` (домена), `ALPN` (`h2`, `http/1.1`), списка cipher suites.
   - **QUIC Initial (HTTP/3):** определение Long Header, версии QUIC (`v1`/`v2`), счётчик безответных пакетов на UDP/443 (сигнал блокировки QUIC).
   - **DNS & TCP-аномалии:** декодер DNS-запросов и подсветка `TCP RST`, повторных передач (Retransmissions) и `Zero-Window`.
3. **Визуализация:** интерактивная диаграмма потоков (Flow Ladder SVG), таблица сессий с фильтром и поиском по SNI/IP.
4. **Demo-режим (10-Second Aha!):** встроенный генератор валидного бинарного `.pcap` дампа в памяти (содержащего DNS-запрос, успешный TLS 1.3 `h2` handshake, заблокированный `QUIC` на UDP/443 и `TCP RST` обрыв).
```

---

## Раунд 3 — Вирусные AI-скиллы и наглядные утилиты

### 3.1 Caveman & Token-Shredder Diff Studio

```markdown
Собери автономный одностраничный HTML-файл `caveman-shredder.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Детерминированный «шредер воды» для `SKILL.md`, `CLAUDE.md`, `AGENTS.md` и `.jsonl`-транскриптов, сжимающий промпты в режимы `Caveman` / `UltraCave` / `MegaCave` с визуальным пословным Diff.

**Функциональные требования:**
1. **AST-изолятор защищённых блоков (`segmentMarkdown`):** обходит YAML frontmatter (`--- ... ---`), fenced-код (```` ``` ````), inline-код (`` `...` ``), URL и пути к файлам (`/opt/...`, `./src/...`) — они НИКОГДА не подвергаются сжатию.
2. **4 уровня сжатия (EN + RU):** `0. Оригинал`, `1. Caveman` (срезает вежливые штампы и вводные обороты), `2. UltraCave` (убирает артикли, слабые наречия и дубли абзацев), `3. MegaCave` (телеграфные сокращения).
3. **Поддержка `.jsonl` транскриптов:** схлопывание повторяющихся одинаковых tool-ошибок с пометкой `[×N retries collapsed]`.
4. **Visual Word Diff & Экономика:** подсветка удалённой воды красным, замен зелёным, защищённых блоков голубым; калькулятор токенов и экономии `$ / 1000 вызовов` + кнопка экспорта готового `SKILL.md` под выбранный режим.
5. **Demo-режим (10-Second Aha!):** 3 демо (раздутый `SKILL.md`, зацикленный `.jsonl`, промпт на грани OOM).
```

---

### 3.2 `SKILL.md` Chaos Simulator & State-Machine X-Ray

```markdown
Собери автономный одностраничный HTML-файл `skill-chaos-xray.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Визуальный анализатор поведенческой логики `SKILL.md` / `AGENTS.md` и тренажёр-симулятор устойчивости инструкций к типовым агентным сбоям.

**Функциональные требования:**
1. **Парсер `SKILL.md`:** извлекает YAML frontmatter (`name`, `description`), фазы/шаги (`## Phase / Фаза`), жёсткие императивы (`MUST`, `NEVER`, `ALWAYS`, `STOP`, `ЗАПРЕЩЕНО`), ссылки на внешние скрипты и `Failure Modes`.
2. **Интерактивная SVG-блок-схема:** визуализирует граф выполнения навыка: Триггер → Фазы → Точки остановки / Гейты проверки → Запреты.
3. **Chaos Stress-Test (6 сценариев сбоев):** автоматический прогон скилла с оценкой риска (0–100) по сценариям:
   - Попытка агента пропустить фазу и сразу писать код (проверка наличия Stop-Gate).
   - Вызов `/clear` или компактизация контекста посередине задачи (проверка записи состояния в файл).
   - Уверенная галлюцинация фактов/путей (проверка Verification Gate).
   - Конфликт взаимоисключающих запретов внутри одного документа.
   - Скрытые инъекции / небезопасные команды.
   - Размытое описание триггера в `description` (ложные срабатывания).
4. **Demo-режим (10-Second Aha!):** 2 демо — хрупкий скилл «на коленке» (ловит 4 пробоины) и эталонный crash-proof скилл.
```

---

### 3.3 Butterfly-Effect Storyboarder (Text-to-Causal-Graph)

```markdown
Собери автономный одностраничный HTML-файл `butterfly-storyboarder.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Генератор интерактивных причинно-следственных цепочек (в духе `Cateno` и `Now I Get It`): превращает сухой постмортем, `git log`, историческую заметку или конспект статьи в анимированный интерактивный граф «Эффекта бабочки».

**Функциональные требования:**
1. **Мульти-парсер входного текста:** понимает стрелочный DSL (`Событие A -> Следствие B -> Эффект C`), Markdown-списки с отступами, хронологические заметки (`[2026-01] ...`) и JSON-графы.
2. **Интерактивный SVG DAG с анимацией:** горизонтальная/вертикальная укладка узлов по уровням (упрощённый Sugiyama layout), кривые Безье, панорамирование и зум. При клике на любой узел подсвечивается вся цепочка его первопричин (назад) и каскадных последствий (вперёд).
3. **Режим презентации (Story Walkthrough):** кнопки `Предыдущий шаг / Следующий шаг` с плавным фокусом на карточку события.
4. **Экспорт в 1 автономный HTML-слайд:** кнопка `Скачать интерактивный слайд (.html)` генерирует самостоятельный файл только для чтения с встроенными данными и SVG-графом для отправки коллегам.
5. **Demo-режим (10-Second Aha!):** 2 встроенные истории — (1) технический постмортем «Как одна опечатка в DNS привела к каскадному падению», (2) историческая цепочка «Извержение Тамборы 1815 → Франкенштейн и велосипед».
```

---

### 3.4 Clippy Context Tamagotchi (Retro-OS Agent Health Monitor)

```markdown
Собери автономный одностраничный HTML-файл `clippy-context-tamagotchi.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Ретро-десктоп в стиле Windows 95 (`Dark-95` / `Win95 Classic`), где анимированный векторный Скрепыш в реальном времени «питается» вашим промптом или `.jsonl`-логов и наглядно реагирует на переполнение окна, повторы и Context Rot.

**Функциональные требования:**
1. **Живой SVG-Скрепыш с 6 состояниями здоровья:** `Zen` (чистый контекст), `Curious`, `Fluff Bloated` (толстеет пропорционально доле «воды» и потеет), `Loop Dizzy` (глаза-крестики при повторах/ошибках), `Panic` (трясётся и краснеет при >75% окна) и `OOM Ghost` (становится призраком при >95% окна).
2. **Облачка-реплики и Web Audio 8-bit синтезатор:** контекстные советы при изменении состояния и по клику на персонажа + опциональные 8-битные звуки с кнопкой Mute (выключены по умолчанию).
3. **Телеметрия здоровья (0–100):** 3 прогресс-бара (`Заполнение окна`, `Доля воды`, `Повторы / Зацикливание`) и переключение размера окна (`2K`–`200K`).
4. **Demo-режим (10-Second Aha!):** 3 кнопки состояний — здоровый компактный промпт, зацикленный `.jsonl` и перегруженный контекст на грани OOM.
```

---

## Раунд 4 — Bitrix24

### 4.1 Bitrix24 Webhook Blast-Radius Auditor & MCP Config Builder

```markdown
Собери автономный одностраничный HTML-файл `b24-webhook-mcp-auditor.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Аудитор прав входящего вебхука Битрикс24 и генератор безопасной конфигурации для подключения AI-агентов (`mcp.json` + защитный `SKILL.md`).

**Функциональные требования:**
1. **Анализ вебхука и скоупов:** парсит URL вебхука (`/rest/{user_id}/{token}/` или `/rest/api/...`), принимает вставленный JSON-ответ методов `scope` / `profile` / `crm.type.list` (плюс опциональная кнопка `Live Check` через `fetch` для порталов с открытым CORS).
2. **Матрица Blast Radius (база 40+ скоупов Битрикс24):** группировка прав по уровням риска (`Read-Only`, `CRM Write/Delete`, `PII / HR / user`, `Disk Exfiltration`, `Exec / bizproc / robot`) с расчётом интегрального индекса риска для ИИ-агента и маскированием токена вебхука при отображении.
3. **Генератор артефактов в 1 клик:**
   - Готовый `mcp.json` (конфиги под `bit2beat/bitrix24-mcp` и официальный `bitrix24/b24restdocs`).
   - Готовый `SKILL.md` для Claude Code / Cursor с жёсткими Confirmation Gates (запрет на удаление сущностей, массовые рассылки и запуск `bizproc` без явного аппрува человека).
4. **Demo-режим (10-Second Aha!):** 2 демо-профиля — опасный админский вебхук (`crm`, `user`, `disk`, `bizproc`, `im`) и безопасный ограниченный вебхук для чтения CRM и задач.
```

---

### 4.2 Bitrix24 `batch` Dependency & `$result[...]` Visual Builder

```markdown
Собери автономный одностраничный HTML-файл `b24-batch-builder.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Визуальный конструктор и отладчик `batch`-цепочек Битрикс24 с проверкой ссылок `$result[...]`, лимита 50 команд и генерацией кода.

**Функциональные требования:**
1. **Интерактивный редактор шагов:** добавление, удаление, перестановка (`↑`/`↓`), пресеты типовых методов (`crm.lead.get`, `crm.contact.add`, `crm.deal.add`, `crm.item.add`, `crm.timeline.comment.add`, `tasks.task.add`, `user.get`) и JSON-параметры.
2. **Анализатор зависимостей `$result[key][...]` и SVG DAG-граф:**
   - Поиск ошибок порядка (`FORWARD_REF`), битых ссылок (`BROKEN_REF`), циклов и дублей ключей.
   - Детектор **разрыва чанка (`CHUNK_BREAK`)** на границе лимита **50 команд** в одном `batch`.
   - Кнопка **«Авто-сортировка»** (топологическая сортировка Кана) для автоматического исправления порядка шагов.
3. **Сериализатор и 5 генераторов кода:** корректное bracket-кодирование Битрикс24 (`fields[NAME]=...`) и экспорт в `cURL (batch.json)`, `b24jssdk (@bitrix24/b24jssdk)`, `REST 3.0 (Idempotency-Key)`, `Python (requests)` и `Raw cmd[...] Query`.
4. **Demo-режим (10-Second Aha!):** 3 демо — (1) `Лид → Контакт → Сделка` с ошибкой порядка, (2) 53 шага с разрывом на границе 50 команд, (3) Смарт-процесс (SPA) + комментарий.
```

---

### 4.3 Bitrix24 `.bpt` Business Process X-Ray (Decompiler & Auditor)

```markdown
Собери автономный одностраничный HTML-файл `b24-bpt-xray.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Первый чисто браузерный декомпилятор, визуализатор и аудитор файлов бизнес-процессов Битрикс24 **`.bpt`**.

**Функциональные требования:**
1. **Распаковка и парсинг `.bpt` без сервера:**
   - Декомпрессия контейнера `.bpt` через нативный браузерный `DecompressionStream` (`deflate` / `gzip` / автоопределение заголовка `0x78 0x9c` или `0x1f 0x8b`).
   - Побайтовый парсер **PHP `serialize()`** на `Uint8Array` (`a:N:{...}`, `s:bytes:"..."`, `i:`, `d:`, `b:`, `N;`, `O:`) с точным сдвигом по байтовой длине UTF-8 строк (для корректной работы с кириллицей!).
2. **Визуализация и статический аудит БП:**
   - Построение интерактивного дерева активностей (`SequentialWorkflowActivity`, `IfElseActivity`, `WhileActivity`, `SetFieldActivity`, `RestActivity`, `WebhookActivity`) + сводка параметров, переменных и констант БП.
   - Поиск проблем перед переносом на прод: хардкодные ID пользователей (`user_\d+`), хардкодные ID воронок/полей (`UF_CRM_*`), циклы `While` без `DelayActivity`, пустые ветки условий.
3. **Экспорт для Git и документации:** выгрузка детерминированного очищенного `JSON` (для `git diff` двух версий `.bpt`) и готовой `Mermaid` flowchart-диаграммы.
4. **Demo-режим (10-Second Aha!):** 2 встроенных генератора валидных сжатых `.bpt`-пакетов в памяти (содержащих PHP `serialize()` структуру реального БП с кириллицей, условиями и зашитым `user_42`), чтобы утилиту можно было проверить в 1 клик без файла с портала.
```

---

### 4.4 `BX24` Placement & Iframe Sandbox

```markdown
Собери автономный одностраничный HTML-файл `b24-placement-sandbox.html` (`[FILE:// READY]`, чистый Vanilla HTML/CSS/JS без внешних CDN, открывается двойным кликом с `file://`).

**Задача:** Локальная песочница-эмулятор родительского окна Битрикс24 для отладки встраиваемых `iframe`-виджетов (`BX24.js` / `@bitrix24/b24jssdk`) без деплоя на сервер и без доступа к порталу.

**Функциональные требования:**
1. **Эмулятор родительского фрейма (`iframe` + `window.postMessage`):** загрузка локального `.html`-виджета (Drag & Drop через `srcdoc` или вставка кода) с имитацией мобильного/десктопного контейнера карточки Битрикс24.
2. **Настройка контекста встраивания:** выбор `PLACEMENT` (`CRM_DEAL_DETAIL_TAB`, `CRM_LEAD_DETAIL_TAB`, `CRM_CONTACT_DETAIL_TAB`, `CRM_DYNAMIC_128_DETAIL_TAB`, `TASK_VIEW_SIDEBAR`), редактор JSON для `PLACEMENT_OPTIONS` (например `{"ID": "404"}`) и `getAuth` (фейковый `domain`, `access_token`, `member_id`).
3. **Мок-шина REST API и лог `postMessage`:** редактор мок-ответов на методы (`crm.deal.get`, `crm.item.get`, `user.current`), перехват и отображение в реальном времени всех вызовов от виджета (`init`, `placement.info`, `resizeWindow`, `fitWindow`, `callMethod`, `callBatch`) с авто-изменением высоты `iframe`.
4. **Demo-режим (10-Second Aha!):** встроенный демо-виджет карточки сделки на `BX24`, который сразу запускается внутри песочницы, запрашивает `crm.deal.get`, рендерит данные и вызывает `BX24.fitWindow()`.
```

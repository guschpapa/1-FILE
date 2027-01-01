const CACHE_NAME = '1file-portal-v1';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './1_SFWA_Auditor_Packer.html',
  './2_AirGap_PCAP_HAR_Forensics.html',
  './3_WebSerial_Logic_Sniffer.html',
  './4_Bytebeat_Shader_LiveStudio.html',
  './5_GGUF_Safetensors_XRay.html',
  './6_Quine_CRM_LocalGraph.html',
  './ai-slop-heatmap-editor.html',
  './b24-batch-builder.html',
  './bento-prompt-compiler.html',
  './caveman-clippy-shredder.html',
  './drop-packer-math-story-studio.html',
  './free-tier-egress-sim.html',
  './gost_xy_matrix_prototype.html',
  './llm-vram-kv-planner.html',
  './local-payload-compressor.html',
  './mcp-skill-context-auditor.html',
  './meta-prompt-interviewer.html',
  './mic-spectrogram.html',
  './model-header-xray.html',
  './netpulse_24_v2_0_tactical_link_monitor.html',
  './network_telemetry_radar_mobile_hud_v4_0_pro.html',
  './pqc-proxy-config-auditor.html',
  './prompt-regression-matrix.html',
  './prompt-shield-sanitizer.html',
  './proxy-route-debugger.html',
  './proxy-sub-forge.html',
  './SkillMesh%20Auditor.html',
  './ternary-moe-bandwidth-sim.html',
  './vibe-dock.html',
  './vibe_tool_dock_single_file_bundler_launcher.html',
  './vibe_tool_dock_v2_1.html',
  './zw_guard_studio.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(PRECACHE_URLS.map((u) => cache.add(u)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && event.request.url.startsWith(self.location.origin)) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match('./index.html'));
    })
  );
});

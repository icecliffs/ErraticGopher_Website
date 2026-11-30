<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
  locale: 'zh' | 'en' | 'ko'
}>()

type ViewId = 'scan' | 'map' | 'agent' | 'archive'

const views: ViewId[] = ['scan', 'map', 'agent', 'archive']
const view = ref<ViewId>('scan')
const reduce = ref(false)
let timer: ReturnType<typeof setInterval> | null = null

const copy = computed(() => {
  if (props.locale === 'en') {
    return {
      title: 'ErraticGopher  //  authorized-lab',
      project: 'authorized-lab',
      status: 'Listening on 127.0.0.1:8963',
      auth: 'Authorized scope only',
      nav: ['Dashboard', 'Agent', 'Port scan', 'Space map', 'Reports'],
      navActive: {
        scan: 'Port scan',
        map: 'Space map',
        agent: 'Agent',
        archive: 'Reports'
      } as Record<ViewId, string>,
      scanTitle: 'Port scan  ·  lab.internal',
      scanHint: 'TCP connect  ·  authorized lab range',
      rows: [
        { host: 'lab-gw.internal', ip: '10.8.0.1', port: '22/tcp', svc: 'OpenSSH 8.9', note: 'ssh' },
        { host: 'lab-web.internal', ip: '10.8.0.14', port: '80/tcp', svc: 'nginx 1.24', note: 'http' },
        { host: 'lab-web.internal', ip: '10.8.0.14', port: '443/tcp', svc: 'nginx 1.24', note: 'https' },
        { host: 'lab-app.internal', ip: '10.8.0.21', port: '8080/tcp', svc: 'HTTP', note: 'http' }
      ],
      hexLabel: 'Banner  ·  lab-web.internal:443',
      mapTitle: 'Space map  ·  service graph',
      mapHint: 'Hosts and fingerprints stay inside the project',
      agentTitle: 'Agent session',
      user: 'Please summarise the open services found in this authorized project, and write them into the archive.',
      agent1: 'The project authorized-lab currently has 3 hosts and 6 open ports. Banners and fingerprints are already linked to the assets.',
      agent2: 'A mapping report has been written. You can open it from the dashboard or the report view.',
      archiveTitle: 'Project archive',
      archiveHint: 'Kept in this project, on this machine',
      reports: [
        { name: 'port-scan-lab.internal', kind: 'Port scan', state: 'Complete' },
        { name: 'space-map-lab.internal', kind: 'Space map', state: 'Complete' },
        { name: 'agent-summary-01', kind: 'Agent note', state: 'Filed' }
      ]
    }
  }
  if (props.locale === 'ko') {
    return {
      title: 'ErraticGopher  //  authorized-lab',
      project: 'authorized-lab',
      status: '127.0.0.1:8963에서 수신 중',
      auth: '승인된 범위만',
      nav: ['대시보드', '에이전트', '포트 스캔', '공간 매핑', '보고서'],
      navActive: {
        scan: '포트 스캔',
        map: '공간 매핑',
        agent: '에이전트',
        archive: '보고서'
      } as Record<ViewId, string>,
      scanTitle: '포트 스캔  ·  lab.internal',
      scanHint: 'TCP connect  ·  승인된 랩 대역',
      rows: [
        { host: 'lab-gw.internal', ip: '10.8.0.1', port: '22/tcp', svc: 'OpenSSH 8.9', note: 'ssh' },
        { host: 'lab-web.internal', ip: '10.8.0.14', port: '80/tcp', svc: 'nginx 1.24', note: 'http' },
        { host: 'lab-web.internal', ip: '10.8.0.14', port: '443/tcp', svc: 'nginx 1.24', note: 'https' },
        { host: 'lab-app.internal', ip: '10.8.0.21', port: '8080/tcp', svc: 'HTTP', note: 'http' }
      ],
      hexLabel: '배너  ·  lab-web.internal:443',
      mapTitle: '공간 매핑  ·  서비스 그래프',
      mapHint: '호스트와 지문은 프로젝트 안에 남습니다',
      agentTitle: '에이전트 세션',
      user: '이 승인된 프로젝트에서 발견된 개방 서비스를 정리해 보관에 남겨 주세요.',
      agent1: '프로젝트 authorized-lab에는 현재 호스트 3대, 개방 포트 6개가 있습니다. 배너와 지문은 이미 자산에 연결되어 있습니다.',
      agent2: '매핑 보고서를 작성했습니다. 대시보드나 보고서 보기에서 열 수 있습니다.',
      archiveTitle: '프로젝트 보관',
      archiveHint: '이 컴퓨터의 이 프로젝트에 저장됩니다',
      reports: [
        { name: 'port-scan-lab.internal', kind: '포트 스캔', state: '완료' },
        { name: 'space-map-lab.internal', kind: '공간 매핑', state: '완료' },
        { name: 'agent-summary-01', kind: '에이전트 메모', state: '보관됨' }
      ]
    }
  }
  return {
    title: 'ErraticGopher  //  authorized-lab',
    project: 'authorized-lab',
    status: '监听 127.0.0.1:8963',
    auth: '仅限授权范围',
    nav: ['仪表盘', '智能体', '空间扫描', '空间测绘', '报告归档'],
    navActive: {
      scan: '空间扫描',
      map: '空间测绘',
      agent: '智能体',
      archive: '报告归档'
    } as Record<ViewId, string>,
    scanTitle: '空间扫描  ·  lab.internal',
    scanHint: 'TCP connect  ·  授权实验室网段',
    rows: [
      { host: 'lab-gw.internal', ip: '10.8.0.1', port: '22/tcp', svc: 'OpenSSH 8.9', note: 'ssh' },
      { host: 'lab-web.internal', ip: '10.8.0.14', port: '80/tcp', svc: 'nginx 1.24', note: 'http' },
      { host: 'lab-web.internal', ip: '10.8.0.14', port: '443/tcp', svc: 'nginx 1.24', note: 'https' },
      { host: 'lab-app.internal', ip: '10.8.0.21', port: '8080/tcp', svc: 'HTTP', note: 'http' }
    ],
    hexLabel: '服务横幅  ·  lab-web.internal:443',
    mapTitle: '空间测绘  ·  服务关系',
    mapHint: '主机与指纹留在当前项目中',
    agentTitle: '智能体会话',
    user: '请在授权范围内汇总该项目已发现的开放服务，并写入归档。',
    agent1: '项目 authorized-lab 当前有 3 个主机、6 个开放端口。服务横幅与指纹已关联到资产。',
    agent2: '测绘报告已写入。可在仪表盘或报告视图中打开。',
    archiveTitle: '项目归档',
    archiveHint: '保存在本机的当前项目中',
    reports: [
      { name: 'port-scan-lab.internal', kind: '空间扫描', state: '已完成' },
      { name: 'space-map-lab.internal', kind: '空间测绘', state: '已完成' },
      { name: 'agent-summary-01', kind: '智能体纪要', state: '已归档' }
    ]
  }
})

onMounted(() => {
  reduce.value =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce.value) {
    view.value = 'scan'
    return
  }
  timer = setInterval(() => {
    const i = views.indexOf(view.value)
    view.value = views[(i + 1) % views.length]
  }, 5200)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div
    class="eg-session"
    :class="{ 'is-static': reduce }"
    role="img"
    :aria-label="
      locale === 'en'
        ? 'Animated mock of an ErraticGopher project session: port scan, space map, agent, and archive.'
        : locale === 'ko'
          ? 'ErraticGopher 프로젝트 세션 모의 애니메이션: 포트 스캔, 공간 매핑, 에이전트, 보관.'
          : 'ErraticGopher 项目会话示意动画：空间扫描、空间测绘、智能体与归档。'
    "
  >
    <div class="eg-session-bar">
      <span class="eg-dots" aria-hidden="true"><i /><i /><i /></span>
      <span class="eg-session-title">{{ copy.title }}</span>
      <span class="eg-session-pill">{{ copy.auth }}</span>
    </div>
    <div class="eg-session-body">
      <aside class="eg-session-side" aria-hidden="true">
        <div class="eg-session-brand">
          <img :src="withBase('/product-logo.png')" alt="" width="22" height="22" />
          <span>{{ copy.project }}</span>
        </div>
        <ul>
          <li
            v-for="item in copy.nav"
            :key="item"
            :class="{ 'is-on': item === copy.navActive[view] }"
          >
            {{ item }}
          </li>
        </ul>
      </aside>
      <div class="eg-session-main">
        <div v-if="view === 'scan'" :key="'scan-' + view" class="eg-sv">
          <header class="eg-sv-head">
            <strong>{{ copy.scanTitle }}</strong>
            <span>{{ copy.scanHint }}</span>
          </header>
          <table class="eg-sv-table">
            <thead>
              <tr>
                <th>Host</th>
                <th>IP</th>
                <th>Port</th>
                <th>Banner</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, i) in copy.rows" :key="row.port + row.ip" :style="{ '--i': i }">
                <td>{{ row.host }}</td>
                <td class="mono">{{ row.ip }}</td>
                <td class="mono">{{ row.port }}</td>
                <td><em>{{ row.svc }}</em></td>
              </tr>
            </tbody>
          </table>
          <div class="eg-sv-hex">
            <div class="eg-sv-hex-label">{{ copy.hexLabel }}</div>
            <pre>0000  48 54 54 50 2f 31 2e 31  20 32 30 30 20 4f 4b 0d
0010  0a 53 65 72 76 65 72 3a  20 6e 67 69 6e 78 2f 31
0020  2e 32 34 0d 0a  43 6f 6e  74 65 6e 74 2d 54 79 70</pre>
          </div>
        </div>

        <div v-else-if="view === 'map'" :key="'map-' + view" class="eg-sv">
          <header class="eg-sv-head">
            <strong>{{ copy.mapTitle }}</strong>
            <span>{{ copy.mapHint }}</span>
          </header>
          <svg class="eg-sv-map" viewBox="0 0 520 250" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="eg-map-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stop-color="var(--eg-accent)" stop-opacity="0.15" />
                <stop offset="1" stop-color="var(--eg-accent)" stop-opacity="0.8" />
              </linearGradient>
            </defs>
            <path class="eg-map-path" d="M90 125 L210 70 L210 180 L350 125" />
            <path class="eg-map-path eg-d2" d="M350 125 L430 70" />
            <path class="eg-map-path eg-d3" d="M350 125 L430 180" />
            <g class="eg-map-node eg-d1" transform="translate(90 125)">
              <circle r="22" />
              <text y="4">GW</text>
            </g>
            <g class="eg-map-node eg-d2" transform="translate(210 70)">
              <circle r="22" />
              <text y="4">WEB</text>
            </g>
            <g class="eg-map-node eg-d3" transform="translate(210 180)">
              <circle r="22" />
              <text y="4">APP</text>
            </g>
            <g class="eg-map-node eg-d4" transform="translate(350 125)">
              <circle r="22" />
              <text y="4">443</text>
            </g>
            <g class="eg-map-node eg-d5" transform="translate(430 70)">
              <circle r="18" />
              <text y="4">TLS</text>
            </g>
            <g class="eg-map-node eg-d6" transform="translate(430 180)">
              <circle r="18" />
              <text y="4">NGX</text>
            </g>
          </svg>
        </div>

        <div v-else-if="view === 'agent'" :key="'agent-' + view" class="eg-sv">
          <header class="eg-sv-head">
            <strong>{{ copy.agentTitle }}</strong>
            <span>{{ copy.project }}</span>
          </header>
          <div class="eg-sv-chat">
            <div class="eg-msg is-user" style="--i: 0">{{ copy.user }}</div>
            <div class="eg-msg is-agent" style="--i: 1">{{ copy.agent1 }}</div>
            <div class="eg-msg is-agent" style="--i: 2">{{ copy.agent2 }}</div>
          </div>
        </div>

        <div v-else :key="'archive-' + view" class="eg-sv">
          <header class="eg-sv-head">
            <strong>{{ copy.archiveTitle }}</strong>
            <span>{{ copy.archiveHint }}</span>
          </header>
          <ul class="eg-sv-files">
            <li v-for="(r, i) in copy.reports" :key="r.name" :style="{ '--i': i }">
              <span class="eg-file-name">{{ r.name }}</span>
              <span class="eg-file-kind">{{ r.kind }}</span>
              <span class="eg-file-state">{{ r.state }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="eg-session-status">
      <i class="eg-live" aria-hidden="true" />
      <span>{{ copy.status }}</span>
      <span class="eg-session-sep">·</span>
      <span>{{ copy.project }}</span>
    </div>
  </div>
</template>

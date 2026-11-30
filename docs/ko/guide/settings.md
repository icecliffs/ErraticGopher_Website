# 시스템 설정

::: info 스크린샷에 대해
스크린샷은 중국어 간체 UI에서 촬영했습니다. 이미지의 버전 워터마크는 촬영 당시 빌드만 반영하므로, 현재 버전은 앱의 정보 페이지와 [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest)를 확인하세요.
:::

왼쪽에서 「시스템 설정」을 엽니다. 왼쪽은 그룹, 오른쪽은 폼입니다. 공간 매핑, 대규모 모델 구성, 알림, 전역 프록시, 에이전트, SSH 호스트, MCP, Skills, 도구, 모양과 언어가 있습니다.

설정은 이 컴퓨터의 `global.db`에 기록됩니다. 아래 스크린샷에는 실제 키, 토큰, 호스트 비밀번호가 없습니다.

## 공간 매핑

여기에서 공간 매핑 플랫폼의 엔드포인트와 자격 증명을 구성합니다. 프로젝트의 [공간 매핑](/ko/guide/spacemap) 페이지는 API 키가 없으면 이 단계를 마치라고 안내합니다. 본인 계정만 사용하고, 질의는 서면 승인 범위 안에 두세요.

![공간 매핑 플랫폼 설정](/screenshots/09-settings-spacemap.png)

## 대규모 모델 구성 {#대규모-모델-구성}

연결할 수 있는 제공자가 나열됩니다(점검 당시 DeepSeek, GLM, Qwen 및 추가 엔드포인트). 각 항목에는 이름, API 형식, Base URL, API 키가 필요합니다. 사용자 지정 헤더를 넣고 서비스에서 모델 목록을 가져올 수 있습니다. 저장 전에 연결을 시험하세요. 구성된 엔드포인트 수도 표시됩니다.

![대규모 모델 구성](/screenshots/10-settings-llm.png)

에이전트는 여기에 구성된 모델에 의존합니다. 모델이 없어도 UI는 둘러볼 수 있지만 실제 대화는 할 수 없습니다.

## 알림 {#알림}

알림 그룹을 만들고 웹훅 같은 채널을 연결합니다. 프로젝트 설정에서 해당 프로젝트의 메시지를 선택한 그룹으로 보낼 수 있습니다. 구성하기 전에는 아무것도 전송되지 않습니다.

![알림](/screenshots/11-settings-notifications.png)

![새 알림 그룹](/screenshots/12-settings-notifications-new-group.png)

## 전역 프록시

프록시 라우트와 프록시 풀이 있습니다. 라우트는 어떤 트래픽이 어떤 출구를 쓸지 정하고, 풀은 사용 가능한 노드를 유지합니다. 에이전트 그룹에는 에이전트 전용 프록시 풀 설정이 따로 있습니다.

![프록시 라우트](/screenshots/13-settings-proxy-routes.png)

![전역 프록시 풀](/screenshots/14-settings-proxy-pool.png)

![에이전트 프록시 풀](/screenshots/15-settings-agent-proxy-pool.png)

## 에이전트 {#에이전트}

에이전트 설정에는 여러 하위 탭이 있습니다.

### 실행 환경

Kali Docker 도구 상자 또는 WSL 도구 상자를 켤 수 있습니다(기본값은 꺼짐). 켠 뒤에만 에이전트가 일부 명령을 해당 환경으로 전달합니다. 격리 수준은 격리 없음, 격리 우선, 격리 필수이며, 격리를 필수로 두고 사용 가능한 환경이 없으면 명령이 이 컴퓨터로 떨어지지 않습니다. 점검 당시 두 도구 상자는 꺼 두었습니다.

![에이전트 실행 환경](/screenshots/16-settings-agent-runtime.png)

### 도구와 훅

에이전트가 호출할 수 있는 도구를 켜고 훅을 구성합니다. 용도를 이해하고 대상이 승인된 경우에만 사용하세요.

![도구와 훅](/screenshots/17-settings-agent-tools-hooks.png)

### 전역 동작

시간 초과, 재시도, 컨텍스트 같은 실행 매개변수를 제어합니다. 내용이 길어 스크린샷이 두 장입니다.

![전역 동작(위)](/screenshots/18-settings-agent-global-behavior-1.png)

![전역 동작(아래)](/screenshots/19-settings-agent-global-behavior-2.png)

### 미리 정의된 역할

기본, 레드팀, 침투, 자격 증명 확보, 정찰 같은 역할을 검토하고 조정할 수 있습니다. 이 설명서는 설정 위치만 안내하며 역할 프롬프트나 공격 방법은 펼치지 않습니다.

![에이전트 역할](/screenshots/20-settings-agent-roles.png)

## SSH 원격 호스트

에이전트가 쓸 수 있는 호스트를 등록합니다. 호스트를 추가하려면 연결 정보가 필요합니다. 로그인 권한이 있는 기기만 추가하고, 비밀번호나 개인 키를 설명서나 Git 저장소에 넣지 마세요.

![SSH 원격 호스트](/screenshots/21-settings-ssh.png)

![새 SSH 호스트](/screenshots/22-settings-ssh-new-host.png)

## MCP

외부 MCP 도구 서버를 연결합니다. 서버를 추가한 뒤에만 에이전트가 해당 도구를 호출할 수 있습니다. 점검 당시 목록은 비어 있었습니다.

![MCP](/screenshots/23-settings-mcp.png)

## Skills

에이전트에 재사용 가능한 설명을 제공하는 스킬 파일을 관리합니다. 추가하기 전에는 목록이 비어 있습니다.

![Skills](/screenshots/24-settings-skills.png)

## 도구

시스템 도구와 사용자 지정 도구에서 에이전트가 호출할 수 있는 도구를 검토하거나 확장합니다. 검증되지 않은 외부 도구를 승인되지 않은 대상에 사용하지 마세요.

![시스템 도구](/screenshots/25-settings-tools-system.png)

![사용자 지정 도구](/screenshots/26-settings-tools-custom.png)

## 모양과 언어 {#모양과-언어}

UI 언어는 시스템을 따르거나 중국어 간체, English, 한국어로 고정할 수 있습니다. 테마에는 클레이, 클라우드 마카롱, 미니멀 콘솔 등이 있으며 강조색을 바꿀 수 있습니다. 이 설명서의 스크린샷은 중국어 간체와 어두운 콘솔 스타일입니다.

![모양과 언어](/screenshots/27-settings-appearance.png)

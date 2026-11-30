# 다운로드와 설치

이 장은 실제로 실행한 공개 `_nolic` 배포 패키지를 기준으로 합니다. 정확한 버전은 [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest)와 앱의 정보 페이지를 따르세요.

## 패키지 받기

[GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest)에서 **최신** 릴리스의 플랫폼별 zip을 받습니다. 파일 이름은 보통 `ErraticGopher-<tag>-<platform>_nolic.zip`이며, `<tag>`는 Releases 페이지에 표시된 값입니다.

| 플랫폼 | 일반적인 자산 이름 |
|------|------|
| Linux x86_64 | `ErraticGopher-<tag>-linux-amd64_nolic.zip` |
| macOS Apple Silicon | `ErraticGopher-<tag>-macos-arm64_nolic.zip` |
| Windows x86_64 | `ErraticGopher-<tag>-windows-amd64_nolic.zip` |

릴리스 페이지에는 `SHA256SUMS.txt`도 있습니다. 받은 뒤 체크섬을 확인하는 것이 좋습니다.

Linux 패키지에는 보통 다음이 들어 있습니다.

```text
ErraticGopher                 # 메인 바이너리
browser/                      # 포함된 headless Chrome 런타임
  chrome-headless-shell
  ...
```

**현재 공개 `_nolic` 패키지는 라이선스 파일이 필요 없고, 시작 후 로그인 페이지도 없습니다.** 브라우저를 열면 UI로 들어갑니다. 다른 에디션을 받았다면 해당 정보 페이지와 시작 안내를 따르세요.

## 시작(권장: 로컬호스트만)

```bash
unzip ErraticGopher-<tag>-linux-amd64_nolic.zip
cd <압축을 푼 디렉터리>
chmod +x ErraticGopher
EG_WEB_ADDR=127.0.0.1:8963 ./ErraticGopher
```

브라우저에서 [http://127.0.0.1:8963/](http://127.0.0.1:8963/)을 엽니다. 시작에 성공하면 터미널이 수신 주소와 개방/토큰 모드를 출력합니다. 아래쪽에는 「서버 모드」가, 모서리에는 현재 버전 번호가 표시됩니다.

Windows와 macOS도 동일하게 압축을 풀고 메인 바이너리를 실행하며, 같은 환경 변수로 수신 주소를 제어합니다.

## 환경 변수

| 변수 | 의미 |
|------|------|
| `EG_WEB_ADDR` | 수신 주소. 예: `127.0.0.1:8963`. 설정하지 않으면 기본값은 `0.0.0.0:8963`(모든 인터페이스) |
| `EG_WEB_TOKEN` | 선택적 접근 토큰. 설정하지 않으면 로그인 없는 개방 모드 |

::: danger 개방 모드를 공용 인터넷에 노출하지 마세요
기본값에서는 신원을 확인하지 않고 모든 인터페이스를 수신할 수 있습니다. 이 포트에 도달할 수 있는 누구나 이 호스트를 조작할 수 있습니다. 로컬 사용 시 `EG_WEB_ADDR=127.0.0.1:8963`을 설정하세요. 원격 접근이 필요하면 `EG_WEB_TOKEN`을 넣고 방화벽 또는 리버스 프록시로 출처를 제한하세요.
:::

## 데이터 디렉터리

프로세스는 **작업 디렉터리**에 데이터를 씁니다. 보통 다음이 보입니다.

- `global.db` — 전역 설정, 프로젝트 목록, 지문, 기타 구성
- 프로젝트 데이터 디렉터리
- `.web-static/` — 런타임에 풀리는 프론트엔드 자원
- `.eg-instance.lock` — 단일 인스턴스 잠금

항상 같은 디렉터리에서 시작하세요. 그렇지 않으면 프로젝트가 사라진 것처럼 보입니다. 비밀 값이 들어 있는 데이터 디렉터리를 Git에 커밋하거나 권한 없는 사람과 공유하지 마세요.

## 첫 실행

이 공개 패키지는 바로 홈으로 들어갑니다. 활성화 코드나 라이선스 파일은 필요 없습니다. 페이지가 비어 있으면 터미널에 출력된 주소와 포트가 `8963`인지, 다른 프로그램이 그 포트를 쓰는지 확인하세요. 더 많은 경우는 [문제 해결](/ko/advanced/troubleshooting)을 보세요.

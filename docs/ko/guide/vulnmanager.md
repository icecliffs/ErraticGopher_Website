# 취약점 라이브러리

::: info 스크린샷에 대해
스크린샷은 중국어 간체 UI에서 촬영했습니다. 이미지의 버전 워터마크는 촬영 당시 빌드만 반영하므로, 현재 버전은 앱의 정보 페이지와 [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest)를 확인하세요.
:::

전역 「취약점 라이브러리」는 준비한 Markdown / HTML / PDF 문서와 Nuclei 템플릿을 위한 로컬 지식 베이스입니다. 프로젝트의 [취약점 관리](/ko/guide/vulnreports)와는 다릅니다. 라이브러리는 자료 인덱스이고, 다른 페이지는 현재 프로젝트의 발견 대장입니다.

「문서」와 「Nuclei 템플릿」을 전환하고 제품/시스템 또는 CVE 스타일 키워드로 검색할 수 있습니다. 경로가 없고 인덱스가 없으면 수는 0이고, 일치하는 문서가 없다고 표시됩니다.

![취약점 라이브러리](/screenshots/06-vulnmanager.png)

## 경로 설정

오른쪽 위 「경로 설정」에서 문서 디렉터리와 Nuclei 관련 경로, 인덱스 사용 여부를 지정합니다. 저장한 뒤 「인덱스 시작」을 실행하세요. 이 설명서의 스크린샷에는 실제 경로가 없습니다.

![라이브러리 경로 설정](/screenshots/07-vulnmanager-path-settings.png)

## Nuclei 템플릿

Nuclei 탭은 인덱싱된 템플릿 통계를 보여 줍니다. 먼저 경로 설정에서 템플릿 디렉터리를 지정해야 합니다.

![Nuclei 템플릿 보기](/screenshots/08-vulnmanager-nuclei.png)

::: tip
라이브러리는 이미 로컬에 둔 자료를 찾는 데만 도움이 됩니다. 이 설명서는 공격 템플릿을 작성하거나 실행하는 방법을 다루지 않습니다.
:::

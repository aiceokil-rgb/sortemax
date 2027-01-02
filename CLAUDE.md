# SorteMax 작업 규칙 (시작 안내)

이 파일을 먼저 읽고 시작한다. 작업을 끝낼 때마다 "지금 상태"·"남은 일"·새 결정을 갱신한다. 대화가 압축된 뒤에는 이 파일을 다시 연다.
이 파일은 사이트에 공개되므로 비밀번호·키는 적지 않는다.

## 이 앱
- **SorteMax Mega**: 브라질 Mega-Sena 번호 생성·통계·조합(fechamento)·모의추첨 무료 PWA. 5개 언어(포·스·영·한·중 간체), Duriup 브랜드.
- 사이트 https://sortemax.duriup.com.br (GitHub Pages 자동 배포). 소개와 설치 안내는 `/baixar/`.
- 앱 폴더 `D:\ZZ-Local\DuriupGrp\AppDev\SorteMax`. 우편함 `D:\ZZ-Local\DuriupGrp\_교환\SorteMax\`, 공용 `D:\ZZ-Local\DuriupGrp\AppDev\_공용\`.

## 지금 상태
- 웹앱 v2.5.47 운영 중(kit 1.8.1 — 0102: 폰 안 자료 사본 `kit/dk-copia.js`(`<head>` 맨 앞, 대상 `sm_hist`·`sm_papel` — 저장 자리 이름을 새로 만들거나 바꾸면 `data-ls` 도 같이), **판 번호는 이제 다섯 곳**(index.html 의 dk-copia `data-v` 가 더해짐 — 안 올리면 새 판 앞 사본이 안 남음), "전체 삭제"는 `DuriupCopia.wipe()` 로 사본도 지움, 시험 chk_copia.js(크롬·webkit)·알약 시험 서버 pill_srv.js [KIL 0102 "사본 ok"]. 2.5.46: 0101 저녁: 안드로이드에서 wa.me 단추는 kit 가 잡아 폰의 WhatsApp(Business 포함)을 바로 엶 — 앱은 wa.me 링크를 그대로 쓰면 되고 그 페이지에 kit 만 실려 있으면 됨, 시험 chk_wa.js [본부 0101]. 2.5.45: 0101 오후: `build-results.mjs` 는 지우지 않고 바뀐 페이지만 쓴다(통째로 지우고 다시 쓰다 끊겨 795장이 빠진 일), PC 예약은 끊긴 표시 `results-update.running` 이 있으면 이어서 다시 만듦, 바닥글 연도는 저절로. 2.5.44: 0101: 결과·볼량 페이지를 보고 뒤로 오면 나가기 전 탭(`sm_tab`·`tabBack()`, 꼭 kitInit 뒤에), 볼량 보낸 링크에 계산 값(`/bolao/?p=&v=&n=&pr=&dkl=`), 결과·볼량·확률 페이지는 포어 원문 그대로 두고 `paginas-i18n.js` 가 화면 글자만 앱에서 고른 말로 바꿈(원문을 고치면 이 파일도 같이, 고치면 두 스크립트의 `?v=` 올림), 특집 표에 3100회, 시험 chk_paglang.js [KIL 0101]. 2.5.43: kit 1.7.4 — 1231: 크롬이 아닌 안드로이드 브라우저(삼성 인터넷·엣지·오페라·파이어폭스)는 설치 창 대신 "크롬에서 열어 설치해요"로 넘긴다(그 브라우저가 만든 꾸러미는 Play 프로텍트가 막음), 저장한 번호가 있으면 "안 따라가요"를 함께 보임(`temDados`), `/baixar/` 도 같음, 시험 chk_other.js [KIL 1231]. 2.5.42: 1230 밤: 더 보기에 "글자 크기" 보통·크게·아주 크게(kit, 화면 폭을 290 까지 좁게 알림) [KIL 1230]. 새 칸은 폭 290 에서도 본다: 폭 350 이하에서 탭 글자는 폭에 맞춰 작게(낱말 가운데서 안 끊기게)·머리줄 한 줄, 시험 chk_ts.js. 2.5.41: 1230 밤: 값싼 폰에서 버벅이던 것 고침. **뒤흐림(`backdrop-filter`)·큰 `blur`·끝없이 도는 움직임(`infinite`)은 다시 넣지 않는다**(카드·머리줄은 단색, 배경 빛은 멈춘 그러데이션, 반짝임은 처음 두 번만), 글꼴은 첫 그림을 막지 않게 뒤로 받음, 업데이트 알림 자리 `barMount:'.wrap'`. 재는 도구 `작업\SorteMax-홍보\perf\perf.js`, 되돌릴 자리 커밋 3a85336(되돌릴 때도 판 번호는 올린다) [KIL 1230]. 2.5.40: 1230: 글씨 크게 해 둔 폰(인스타 안 창은 글자 2배): `bigTxt()` 가 글자 배율을 재서 1.25배부터 `html.bigtx`(줄바꿈·공 3개씩·번호판 숫자는 칸에 맞춤 `--tz`), 뷰포트 `minimum-scale=1`(한 칸이 넘쳐도 화면 폭이 안 늘어남), 내 번호 탭은 `html.no-nv` 로 ‹ › 숨김, 시험 chk_big.js·chk_big2.js. 새 칸을 만들면 글자 2배로도 본다 [KIL 1230]. 1229 밤: 내 번호 탭 등록 칸 = **"번호 고르고 종이에 적기"**(고르기 → 종이에 적기 → 저장, 종이 한 장 = 게임 셋, 고르는 게임만 크게, "종이에 적음 ✓"은 저장이 아니라 옮긴 표시, 만든 번호의 "종이에 적기" 단추 `papFrom`, 저장 자리 `sm_papel`, 시험 chk_papel.js) [KIL 1229]. **종이는 1장만 연다** `PAPEL_MAX=1` — 여러 장 기능은 만들어 두었고 KIL 이 정할 때까지 올리지 않는다(까닭 `_로컬\수익화-할것.md`). v2.5.38 1229 저녁: 번호판은 종이와 같이 **모든 폭에서 10칸 × 6줄**(폭에 따라 칸 수를 바꾸지 않는다, 시험 chk_grid.js) [KIL 1229], 번호 만든 뒤 저장 상자 아래 다른 앱 한 줄 `DuriupKit.next("sortemax_done", 목록)`. v2.5.37 1229: 추첨 시각이 지나면 바로 결과를 찾고 3분마다 다시 봄(`isDrawn`, 경고 창은 3시간 뒤 `isOverdue`), 번호만 먼저 나오면 "Apurando ganhadores"(`tallying`, 결과 페이지는 `pend`), 덜 채워진 Caixa 답에 멈추던 것 고침. 시험 chk_resultado0101.js, 링크 카드 그림 `작업\SorteMax-홍보\og\og.js`. 옛 기록: v2.5.28 — 1226 오후: 새 판 띠 `#updBar`(앱이 다시 앞에 올 때·30분마다 확인, 열린 화면이 옛 판이면 띠, 저절로 다시 열지 않음), 저장 번호 지우기 = 10초 되돌리기 `#undoBar`, 시험 chk_upd.js·chk_backs.js. 1226: 만든 번호 먼저·저장 상자 뒤(3개 이상이면 위에 한 줄 "모두 저장"), 저장한 번호가 있으면 내 번호 탭 맨 위, Virada 특집은 들어가면 특집이 맨 위(`topSync`, 시험 chk_top.js). 새 뒤로 가기·‹ ›·다른 앱에서 온 손님에게도 설치 띠. 1225: 행운 번호 = 이름+생일 글자 전체로 씨앗(같은 사람 늘 같은 번호, 3,000명에 3,000가지 — 옛 식은 250가지), 폭 276 에서 안 넘침(숫자판 5칸). v2.5.22: 그 회차가 Virada 면(`virDate`, 31/12·1/1 추첨) 첫 화면·저장 창·내 번호에 "3100회 = Mega da Virada · 1월1일", 내 번호에 만든 곳(sm_hist `src` gen·vir·fech·man, 옛것은 비움), 추첨 시각 1/1 = 11h(`drawTime`). 1224: 나가기 단추가 바로 나감. 1223: 생성 뒤 저장 물음 saveBar·늘 자동 저장 sm_autosave, 저장 번호 결과 띠 myBand(sm_band_seen), 아이폰 홈 앱 상태줄 띠 body::before, WhatsApp 채널 WA_CANAL(결과 화면·Mais, 회사 번호 채널 "SorteMax Mega — Resultados"). 1222 아이폰: 결과 카드로 굴리기 showRes·꼬리표 줄바꿈 — 점검표 A~E 기록 `_교환\SorteMax\클코-to-클로드\1222-아이폰-고칠것-보고.md`). 결과는 자동 갱신(최근 3095회). 봇은 GitHub 에서 Caixa·guidi 가 막혀(403) heroku 로 받는다 — heroku 가 늦으면 앱이 추첨 시각 지난 뒤 Caixa 회차별 주소에서 다음 회차를 직접 받는다(`fetchNext`) [1206].
  - 뒤로 가기 = 전 단계(kit 1.3 nav). 공용 부품 `kit/duriup-kit.js`(1.4.6 [기획부·KIL 1207·1208·1210, 1.4.5 = kit 단추·칸 속성 이름 data-dk-*(앱·시험 스크립트에서 옛 [data-go] 등을 잡지 않는다), 1.4.6 = 안드로이드 설치 안내에 "아이콘이 안 보이면 앱 목록에서" 한 줄, 1.4.3 = 처음 주소 잡기·창 닫기·44px·yt- 꼬리표 video, 1.4.4 = 아이폰 안내 브라우저·판별(사파리 26·크롬 iOS)·단추 "Adicionar"·본 뒤 띠 7일 쉼·src() 최근 값] — 설치는 모두 kit: 첫 화면 띠 `#dkInstall`(installMount, Gerador 탭에서만 — 다른 탭은 앱이 hidden), "설치됨" 판별·설치 중 안내도 kit(init `appStart:'source=pwa'`·`playPackage`, 표시 `sm_dk_app` 30일 — 옛 `sm_app` 은 kitInit 앞에서 옮김), Mais 줄 목록(설치·언어·테마·앱 소개 aboutUrl·처리방침). 앱은 beforeinstallprompt·appinstalled 를 듣지 않는다. `#pwaBanner` 는 PLAY_LIVE 날 Play 배너로만(그날 `DKI_OFF` 로 kit 띠 숨김, kit `storeUrl` 로 바꿀지는 KIL·기획부). 처음 꼬리표 `DuriupKit.src()`, 의견·새 소식 보내기 12초 시간 제한, 꼬리표 tiktok·kwai): 서로 광고 띠(모든 탭에서 탭바 바로 위에 고정 `#dkStrip`, 높이는 `sizeStrip()` 이 재서 본문 아래 여백·토스트 자리를 맞춤 [KIL 1205])·앱 더 보기·의견 보내기·아이폰 그림 안내, 맨 끝 탭 Mais = kit `mountMais`. GA 는 kit `DuriupKit.stats`(head, defer 없음)·꼬리표 `?src=`. 의견 WhatsApp 번호는 kit 기본값 한 곳 — 앱 설정에 넣지 않음.
  - 첫 화면 순서 [KIL 1211]: 다음 추첨 → Virada 띠 → Último resultado(#dash) → Opções de Geração·Jogos Gerados(#p-gen) → Resumo Histórico·Avisos(#dash2, main 뒤). #dash2 는 #dash 의 on 을 따라간다(dash2Sync). 시험 chk_order.js.
  - 첫 화면 알림 단추(#bellBtn): 누르면 켜기·끄기 + 토스트 `bell-on-t`/`bell-off-t`(켜진 단추가 반응 없던 것 고침) [KIL 1211]. 첫 화면 친구 소개 카드는 뺐다 — 소개는 Mais(kit) 한 곳 [KIL 1211].
  - 이름 구별 [KIL 1211]: 다른 곳(sortemax.pro·.app 카지노, rifa 업체 "SorteMax")과 섞이지 않게 사이트 제목·설명·og·manifest 설명을 "SorteMax Mega · Duriup" + "Não é cassino nem site de apostas" 로 쓴다(baixar 5개 언어 제목도). 앱 이름·주소·패키지는 그대로. 스토어 짧은 설명은 Play 공개 신청 결과 뒤 같은 기준으로 고친다. 조사 `_로컬\SorteMax-이름조사-v1.md`.
  - **Especial Mega da Virada**(앱 안 패널 `p-vir`, 입구 = 첫 화면(Gerador 탭) 다음 추첨 상자 아래 금색 띠, 주소 `?tab=vir`) [KIL 1204]: 역대 Virada(2008~, 31/12 또는 1/1 추첨) 결과로만 만드는 생성기 3방식(Quentes·Perfil·Só números da Virada)과 추첨기 애니메이션, Raio-X·전체 목록. 회차 표는 `index.html` 의 `/*VIRADA:START*/…/*VIRADA:END*/` = `scripts/build-virada-data.mjs` 가 `data/detalhes.json` 에서 만든다. **새 Virada 결과가 나오면(1/1) 이 스크립트를 돌리고 sw 를 올린다.** "cada sorteio é independente·당첨 약속 아님" 문구를 지킨다.
  - 앱 소개 페이지 https://duriup.com.br/apps/sortemax/ (게시·본문은 홍보실) [1205]: 앱 안에만 링크 — Mais 줄 "Sobre o app"(kit aboutUrl)·바닥글 "Sobre o app"(#ftSobre). 꼬리표 웹 `?src=sortemax-mais`, Play 앱(TWA) `sortemax-app`. 자체광고.json 의 이 앱 url 은 앱 주소 그대로 [기획부 1205 고침].
  - Mega da Virada 볼량·확률 페이지 `/bolao/`·`/probabilidade/` = `scripts/build-virada.mjs`. 회차별 결과 페이지 `/resultado/`.
- Android 앱(TWA): 1.0.1(versionCode 2, minSdk 24) 비공개 테스트(Alpha) 게시(테스터 14명, 국가 브라질·대한민국). 참여 링크 https://play.google.com/apps/testing/br.com.duriup.sortemax. 데이터 보안에 이메일 주소(선택)를 더한 변경 1개가 검토 제출 대기. 1.0.2(vc3, 앱 바로가기) 11/21 게시. 1.0.3(vc4, 테스트 기간 의견 반영 출시 노트) 12/8 검토 제출 [KIL 1208] → 12/8 오후 11:50 통과·비공개 테스트 게시(1209 점검 확인). 12/10 프로덕션 재신청 제출 → **12/11 다시 거절**(같은 까닭: 테스터 참여 부족·의견 반영 업데이트). 검토일부터 14일 더 → 3차 신청은 대기 [KIL 1225]. 원인·계획 `_로컬\Play제출\2차거절-원인-1211.md`.
- Play 비공개 테스트 기록 `_로컬\Play제출\2차테스트-기록.md`, 날마다 숫자 `_로컬\Play제출\DAU-매일.md`.
  - 고칠 때마다 그날 그 기록의 "테스트 기간 의견 → 고친 것" 표에 한 줄(날짜·받은 의견(누가)·고친 것) — KIL·기획부·본부·홍보실과 상의해 고친 것도 의견이다. 재신청 때 이 표가 "의견 받아 반영" 근거 [KIL 1208]. 1.0.3 출시 노트 초안도 거기.
- Play 프로덕션: 12/10 재신청 → 12/11 거절. **3차 신청 대기** [KIL 1225] — 단추가 열려도 누르지 않고, 신청하자고 KIL 에게 묻지 않는다(예약 점검도 같음). 때는 기획부가 숫자를 보고 KIL 과 정한다.
- **Play 숫자 주의** [실측 1211]: 통계 기본 그래프는 "설치한 사용자 수"(깔려 있는 기기)다 — 참여 숫자가 아니다. 신청서·보고에는 "참여도 → 일일 활성 사용자(DAU)·월간 활성 사용자(MAU)"만 쓴다. 11/13~12/9 DAU 는 1~8명(대부분 2~5, 우리 시험 폰 포함). 테스터가 웹앱으로 쓰면 Play 숫자에 안 잡힌다 — "Play 에서 받은 앱으로" 부탁. 의견은 Play "테스트 의견"(스토어 앱 페이지에서 테스터가 남김)이 Google 이 보는 기록.
- Play 개발자 계정 신원·전화·이메일 인증 끝. Play 앱 ID 4975761106023721567. 앱 설정·스토어 등록정보 저장(콘텐츠 등급 전체이용가·PEGI 3).

## 폴더 구조
- `index.html`: 앱 본체 한 파일. 5개 언어 문구 `LANG` 과 조합표 `WHEELS` 가 들어 있다.
- [1227 kit 1.5 로 바뀜 — `AppDev\CLAUDE.md` "kit 1.5" 줄이 앞선다] `manifest.json`, `sw.js`(캐시 이름 `sortemax-vNN`)
- `baixar/`: 설치 안내(5개 언어) / `privacidade/`: 개인정보 처리방침(5개 언어, Play 제출용)
- `data/megasena.json`, `data/latest.json`, `data/detalhes.json`(회차별 날짜·당첨자·상금·추첨 순서): 결과 데이터 / `scripts/update-data.mjs`: 갱신 스크립트 / `scripts/details.mjs`: 상세 모으기(`--all` 은 한꺼번에)
- `resultado/`: 회차별 결과 페이지(포어, 검색용)와 `sitemap.xml` — `scripts/build-results.mjs` 가 만든다(손대지 않음).
- `paginas-i18n.js`: 결과·볼량·확률 페이지 5개 언어 글 / `scripts/build-virada.mjs`: 볼량·확률 페이지
- `icons/`: 아이콘·채널 로고·QR / `.well-known/assetlinks.json`: Play 앱 연결(`.nojekyll` 필요)
- `android/`: TWA 프로젝트(패키지 `br.com.duriup.sortemax`)
- `.github/workflows/`: `update-data.yml`(하루 10회), `build-android.yml`(수동 실행만)
- `CNAME` = `sortemax.duriup.com.br`(지우지 않는다)

## 실행·배포
- 로컬 확인: `python -m http.server 8080` → http://localhost:8080
- 배포: 작업 전에 `git pull`(봇이 data 를 push 한다). 그다음 `git add -A && git commit -m "…" && git push` → 1~2분 뒤 Pages 에 반영.
- 작업은 main 에 바로 반영한다. 브랜치로 올렸다면 main 에 합친 뒤 사이트 확인까지 한다.
- 코드를 고쳐 올릴 때마다 `sw.js` 캐시 이름을 하나 올린다(v31 → v32…). `sw.js` 의 `VER` 는 `APP_VERSION` 과 늘 같게 — 다르면 새 판 띠가 계속 뜬다 [1226]. 앱 판(`APP_VERSION`)을 올리면 `baixar/index.html` 의 `#ver` 판 표시도 같이 [기획부 1208].
- `/baixar/` 의 설치 단추 = kit 설치 창(`DuriupKit.openInstall`, init 은 설치 창만 — 띠·광고·뒤로 가기 없음). 자체 설치 창은 없다 [기획부 1208].
- sw 는 `/`·`/index.html` 응답만 `/index.html` 로 저장한다(다른 페이지를 저장하면 오프라인 때 앱 대신 그 페이지가 뜸).
- main 에 push 한 직후 다른 브랜치를 같이 push 하지 않는다(Pages 배포 실패). 배포가 실패하면 "pages build and deployment" 를 한 번 다시 돌린다.
- 실기기 시험에서 WhatsApp 으로 보낼 때(의견 보내기·초대 공유)는 두 폰의 KIL 계정끼리만 — 다른 연락처·그룹에는 보내지 않는다. 이름·방법은 `D:\ZZ-Channel\공용\폰-쓰는법.md` 끝 장 [KIL 1210].
- 올린 뒤 1~2분 기다렸다가 사이트에서 바뀐 것이 보이는지 직접 확인하고 보고한다.
- 결과 수동 갱신: Actions → "Atualizar resultados Mega-Sena" → Run workflow
- 시각을 정해 두고 할 일은 방 안 예약 대신 윈도우 예약 작업 + 스크립트(`_로컬\예약\`) [KIL 1126].
- Android 새 버전:
  1. `android/app/build.gradle` 의 versionCode·versionName 을 올린다.
  2. Actions → "Build Android (Play)" 를 실행한다.
  3. `android-build` 브랜치에서 `app-release-unsigned.aab` 를 받는다(클라우드 작업 환경에서는 Actions 결과물·큰 파일 Drive 업로드가 막히므로 `android-build`·`play-release` 브랜치의 raw 링크로).
  4. `jarsigner -keystore sortemax-upload.jks <aab> sortemax` 로 서명. 키 비밀번호는 저장소 비밀번호와 같은 것(PKCS12) [실측 1028]. PC 의 jarsigner: `C:\Program Files\Microsoft\jdk-21.0.13.21-hotspot\bin`.
  5. Play Console 에 올린다.

## 내용 규칙
- 화면·기능을 고치기 전에 `AppDev\_공용\앱-원칙.md` — 이 앱이 쓰는 번호·안 쓰는 번호와 까닭은 `인계.md` 1206 장 [KIL 1206].
- 화면 글 기본 언어는 포르투갈어(브라질). 스페인어·영어·한국어·중국어(간체)로 바꿀 수 있고, 5개 언어를 항상 함께 고친다. 중국어는 브라질에 사는 중국 사람용, 휴대폰 언어가 중국어면 처음부터 중국어로 열린다 [KIL 1103].
- 이름·링크는 Duriup 만 쓴다(유튜브 @Duriup, 배너·썸네일 Duriup). Mix Mania, mixmania, Caçador de Mercados, cacadordemercados 는 쓰지 않는다.
- 화면 글에 "보장(garantia/guarantee)"이라는 말을 쓰지 않는다(책임처럼 들림). "수학적 커버리지(cobertura matemática)", "…에 닿도록 짜인 조합", "수학 계산일 뿐 당첨 약속은 아님"으로 쓴다. "보장하지 않는다"는 부정 고지문은 그대로 둔다. Play 스토어 설명도 같은 기준 [KIL 1102].
- 이메일 등록 없이 무료로 쓴다. 들어올 때마다 막는 이메일 화면은 넣지 않는다. 환영 화면에 버전 번호를 작게, 테마는 시스템을 따르며 라이트·다크 토글 [KIL 1008].
- PIX 후원은 넣지 않는다 [KIL 1009].
- 앱 안에 QR, 초대 문구 복사, WhatsApp 공유 [KIL 1008].
- 버튼만 누르면 받게 — 원탭 설치 + Play 스토어 등록 [KIL 1009]. 삼성 인터넷은 웹앱 설치가 Play Protect 에 막히므로("안전하지 않은 앱") manifest 를 주지 않고 Chrome 으로 넘기는 intent 링크.

## 결과 데이터
- `data/*.json` 은 GitHub Actions 가 Caixa 에서 받아 자동으로 갱신한다. 손으로 고치지 않는다.
- 앱에 가짜·예시 당첨 번호를 넣지 않는다(실제 결과로 오해). 최신 결과를 못 받으면 경고(배너와 팝업)를 띄운다 [KIL 1008].
- 조합표를 바꾸면 6개 번호의 모든 추첨 경우를 전수 검사해 보장을 확인한다. 조합은 검증된 최소 설계 표(예: 12개 번호 Quadra 7게임 — 예전 알고리즘은 42게임).
- 회차별 결과 페이지(`/resultado/`, `/resultado/NNNN/`, 목록 `/resultado/p/N/`): 포어만, 데이터 파일 값만(지어낸 값 없음). 갱신 봇이 결과를 받은 뒤 `build-results.mjs` 를 돌려 페이지·사이트맵을 같이 커밋. 봇이 최신 회차를 넣고 빠진 상세를 한 번에 40개까지 채운다. 앱 바닥(5개 언어 `ft-res`)과 설치 안내 바닥에 링크 [KIL 1116].

## Play 공개 날 스위치 [KIL 1103]
- `index.html` 의 `PLAY_LIVE=false` → `true` + sw 캐시 올림: 안드로이드에서 앱 밖으로 들어온 사람(옛 웹앱 포함)에게 웹 설치 배너 대신 "Google Play 에서 받기" 배너(닫아도 기억하지 않아 열 때마다 다시 뜸, GA `play_banner_click`). Play 앱(TWA) 안에서는 설치 배너를 띄우지 않는다. `?play=1` 로 미리 보기.
- `baixar/index.html` 의 `PLAY_LIVE=false` → `true`: 안드로이드는 버튼·설치 순서가 Google Play 로, 삼성 브라우저 안내·FAQ q7 숨김. 아이폰·컴퓨터는 웹 설치 그대로 + "Android: Google Play" 버튼(아이폰은 웹 설치를 지우지 않는다). FAQ q2 → "Play 에 있음"(q2L/r2L). GA `play_click`. `?play=1` 로 미리 보기.
- 공개 날 두 파일을 같이 켜고 sw 캐시를 올린다. 같은 날 알림 신청자·옛 사이트 이메일 남긴 사람에게 Play 설치 안내 메일(주소 목록은 저장소에 넣지 않는다) [KIL 1031]. duriup.com.br/apps/ 의 SorteMax 카드 버튼도 Play 링크로.
- 설치 안내 페이지의 단계별 사용법·조합 예시(10개 → Quadra 3게임, 앱 조합표 그대로)·안전 4가지·FAQ 는 홍보 영상 재료로도 쓴다. 조합표나 가격(PRICE)이 바뀌면 예시 문구 ex-1~3 도 5개 언어 같이 고친다 [KIL 1103].

## KIL 과 정한 결정
- 공개 GitHub 저장소(aiceokil-rgb/sortemax) + GitHub Pages, 주소 sortemax.duriup.com.br [KIL 1007].
- 옛 주소는 새 주소로 넘긴다(301), 둘 다 `?utm_source=mixmania&utm_medium=redirect` 를 붙인다 [KIL 1031]:
  - sortemax.mixmania.blog → https://sortemax.duriup.com.br/ (옛 서버의 `.htaccess`). 옛 `sw.js` 는 지우지 않고 "캐시를 비우고 새 주소로 보내는" 내용(옛 앱을 설치한 폰도 넘어오게).
  - mixmania.blog → https://duriup.com.br/ (워드프레스 `.htaccess` 맨 위 줄, 원본은 서버에 `.htaccess.bk-1031`). hPanel 리디렉션 도구는 "Redirect source must belong to the selected website" 오류로 저장 안 됨.
  - mixmania.blog 도메인은 연장하지 않고 기한이 지나면 없어지게 둔다(지우지 않음).
- Google Search Console 에 새 주소와 옛 주소 등록(애널리틱스로 자동 소유 확인 — gtag 를 지우면 확인이 풀린다). `sitemap.xml`·`robots.txt` 제출, 옛 → 새 "주소 변경" 진행 중 [KIL 1031].
- 옛 사이트의 Formspree 폼은 지우지 않는다 — "새 소식 알림 받기"에 씀 [KIL 1031]: 원하는 사람만 한 번 이메일 등록(첫 화면 공유 카드 아래 + Contato 탭), 등록하면 `sm_notify` 로 다시 안 보임, GA `notify_signup`. Play 데이터 보안에 "이메일 주소(선택, 개발자 커뮤니케이션)"를 더해야 한다.
- 두리업 사이트 앱 모음 duriup.com.br/apps/ (WordPress 페이지 id 284, 메뉴 항목 id 180 "Apps") [KIL 1103]. 앱마다 카드 하나, 앱 주소는 각자 서브도메인 그대로 두고 링크만. SorteMax 주소는 옮기지 않는다. 페이지 원본 사본 `_로컬/duriup-apps-page.html`.
- Play 개발자 계정은 개인 계정, 소노 계정 aiceokil@gmail.com. 수익화 질문에는 "아직 모름" [KIL 1009].
- 서명키와 Play 파일은 Drive `확장프로그램/SorteMax` 에 저장 [KIL 1009].
- 홍보 영상 첫 묶음 8편(숏츠 P01~P06, 롱폼 L01·L02)을 @Duriup 에 올린다. 기획표·완성본 `_로컬/홍보영상/`, 작업 도구(녹화 cast.js·음성 voice.py·렌더 render.py) `D:\ZZ-Local\작업\SorteMax-홍보\`. 끝 화면 A(사이트 주소)는 시험용, 올리는 것은 B(Google Play)판만 정식 공개 뒤. P01 시험본 KIL ok 뒤 나머지를 만든다 [KIL 1105].
- 첫 화면 배너 = 자체 광고 [KIL 1118 공동 지시]: `house-ads.json`(= `D:\ZZ-Local\DuriupGrp\AppDev\_공용\자체광고.json` 사본)에서 `live:true` 이고 `sortemax` 가 아닌 것만(5개 언어 `line`, GA `house_ad_click`). 못 받으면 HTML 안 채널 3개 그대로. 공용 파일이 바뀌면 이 사본도 같이 고쳐 올린다(sw 는 이 파일을 캐시 안 함). 다른 앱도 `https://sortemax.duriup.com.br/house-ads.json` 을 읽는다.
- Play 테스터는 공용 명단 `D:\ZZ-Local\DuriupGrp\AppDev\_공용\_로컬\Play-테스터.md`, 절차 한 장 `D:\ZZ-Local\DuriupGrp\AppDev\_공용\Play-비공개테스트-프로덕션-절차.md`(프로덕션 신청 뒤 6장 갱신). 승인되면 `DuriupGrp\_기획부\SorteMax-현황.md` 에 "승인" — Câmbio 시작 신호 [KIL 1118].

## Play 제출 참고
- 앱 이름 "SorteMax Mega: Gerador Grátis", pt-BR, 앱, 무료. 콘텐츠 등급 "다른 모든 앱", 온라인 콘텐츠 = 예(TWA), 나머지·도박 관련 = 아니오.
- 개인정보 URL `/privacidade/`, 로그인 없음, 광고 없음, 광고 ID 안 씀, 18+, 정부·금융·건강 아님, 카테고리 도구.
- 데이터 보안: 대략적 위치·앱 상호작용·기기 ID 를 애널리틱스용으로 수집(공유 없음, 임시 아님, 필수), 전송 암호화, 계정 없음.
- 스토어 등록정보 `SorteMax-loja.zip`(글·아이콘·그래픽 이미지·스크린샷 7장 0~6 순서). 아이콘·그래픽 이미지는 AI 생성 라벨(Claude 제작), 스크린샷은 실제 화면이라 라벨 없음. 이미지 올리기는 Claude in Chrome 의 파일 올리기(내장 브라우저는 파일 선택 창을 못 다룸).
- 테스터 목록 "SorteMax testadores" 14명(명단 `_로컬/Play제출/테스터-명단-1030.txt`), 부탁글 `_로컬/Play제출/테스터-부탁글.md`.
- 앱 서명 키 SHA-256(E1:81:CC…75:FA)이 `assetlinks.json` 에 있음(애셋 링크 검사 linked=true).
- 사용자 도메인 HTTPS 인증서가 안 나오면 Pages 의 Custom domain 을 지웠다가 다시 넣는다.

## 홍보 숏폼 정기 일 [기획부 1220]
- 홍보실 대기열 파일에서 이 앱 남은 편이 모자라면(기준은 홍보실이 정해 대기열 파일 맨 위에 적음), 다른 일이 끝나는 대로 다음 숏폼을 만든다 — 기획부·KIL 을 기다리지 않는다. 한 편 = 5개 언어 판(pt 먼저, es·en·zh·ko). SorteMax 는 틱톡 금지 — Kwai·릴스용.
- 그래픽카드는 공용 차례표(본부가 만듦)대로 — 차례표가 생기기 전엔 렌더 전에 다른 방이 쓰는지 확인. 다 되면 홍보실 받은함 `_교환\홍보실\클로드-to-클코\` 에 "앱숏폼 SorteMax N편 × 5개 언어 — 경로" + 언어별 Kwai 글.
- 이미지·썸네일 규칙은 `D:\ZZ-Channel\본부\_파이프라인\클코-공통.md` "이미지·썸네일" 장 — 배경 화려하게, 간판·화면·카드는 가상 내용으로 채움("no text" 꼬리 금지), 썸네일은 광고처럼 만들어 KIL 컨펌 자리에. GPU 가 밀리면 이미지는 노트북(`공용\노트북-요청.md`, 자리 `D:\ZZ-Channel\_작업교환\앱\SorteMax\노트북\`), 순서는 기획 → 스토리 → 컷 구상 → 프롬프트 → 노트북 요청 [KIL 1221].

## 남은 일
1. 비공개 테스트 계속 — 3차 신청은 대기 [KIL 1225](위 "지금 상태"). 무엇이 더 있어야 하는지는 `_교환\SorteMax\클코-to-클로드\1225-Play3차-대기-보고.md`.
2. 설치 뒤 주소창이 없는지 테스트 기기에서 확인.
3. Search Console 검색어(어떤 말로 찾아오는지) 확인. 정식 공개 뒤 옛 사이트 방문자에게 Play 설치 안내 메일, 다음 버전에 "업데이트 알림 받기".

## 공용 자원을 건드리는 것
1. GitHub 저장소 https://github.com/aiceokil-rgb/sortemax (공개). 브랜치 main: 사이트 / android-build: 서명 없는 AAB / play-release: 서명한 AAB와 스토어 zip
2. 결과 갱신 봇: `update-data.yml` 이 UTC 기준 하루 10회 `data/` 를 push 한다. PC 예약 작업도 같은 일을 한다(아래).
3. 도메인·DNS: duriup.com.br 는 Hostinger. CNAME `sortemax` → `aiceokil-rgb.github.io`(바꾸지 않는다).
4. 이메일: contato@duriup.com.br 는 Hostinger 사서함, aiceokil@gmail.com 으로 사본 전달. 새 소식 알림 신청(Formspree, 받는 주소 contato@duriup.com.br [1219])은 Gmail 필터가 받은편지함을 건너뛰고 라벨 "SorteMax 알림신청"에 모은다. 이 메일들이 알림 명단 원본이니 지우지 않는다.
5. 외부 데이터: Caixa API `servicebus2.caixa.gov.br/portaldeloterias/api/megasena`. 예비로 guidi·heroku 미러.
6. 코드 안의 공개 값(비밀 아님): Google 애널리틱스 `G-7KKRM14D7Y`, 새 소식 알림용 Formspree 폼 주소(무료 요금제 월 접수 한도 있음).
7. 서명키 `sortemax-upload.jks` 와 비밀번호 안내 txt: `D:\ZZ-Local\DuriupGrp\AppDev\SorteMax\_로컬\서명키\`(git 제외), 백업 Drive `확장프로그램/SorteMax`. 저장소에는 없다.
8. Google Play Console: 개발자 계정 aiceokil@gmail.com, 패키지 `br.com.duriup.sortemax`.
9. 다른 채널 폴더를 계속 읽는 곳은 없다(`icons/duriup-yt.png` 는 두리업 로고 사본).
- API 키·토큰은 없다. Windows 예약 작업 "SorteMax-결과갱신"(매일 08:50·12:50·16:50·21:50·22:50·23:50 브라질 시각, 2027년 1월1일만 11:05~16시 10분마다 더함 [기획부 1229], `_로컬\예약\results-update.ps1`, 기록 `results-update.log`)이 PC 에서 같은 갱신 스크립트를 돌려 data·resultado 를 올린다(커밋 "dados: concurso N (PC)") — GitHub 봇은 Caixa 403 이라 heroku 가 멈추면 못 받음 [KIL 1207]. PC 가 꺼져 있으면 켜질 때 한 번 돈다. 코드·설정에 `D:\ZZ-Channel\…` 절대 경로도 없다.

## 채널 정보가 바뀔 때
- 3채널(소노·시네·두리업) 이름·주제·로고가 바뀌면 같이 고친다: 앱 배너, 채널 목록(5개 언어), `/baixar/` 페이지, 공유 문구.
- KIL 의 claude.ai 사용자 기본 설정(Settings → 개인 선호사항)은 내가 못 고친다. 바뀐 내용을 넣은 **설정 전체 문구**를 보고에 붙여서 그대로 바꿔 넣을 수 있게 준다.
- 현재 채널: 소노 @sognodargento(이탈리아 60년대 음악) / 시네 @CinemaBallad(영화 음악) / 두리업 @Duriup(코인·주식, 브라질)

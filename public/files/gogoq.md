# GogoQ - 그룹 일정 관리 캘린더

그룹원들과 함께하는 게임 및 모임 일정을 간편하게 관리할 수 있는 웹 애플리케이션입니다.
복잡한 일정 조율 없이, 한 곳에서 모든 일정을 생성하고 공유할 수 있습니다.

Supabase의 실시간 동기화 기능을 활용해
누군가 일정을 추가하거나 수정하면 모든 사용자에게 즉시 반영되어,
항상 최신 상태의 일정을 유지할 수 있습니다.

2026.03부터 개발 중인 개인 프로젝트로, 서비스 기획과 개발을 담당하고 있습니다.

## 기능

- 그룹 생성/초대
- 캘린더 뷰 (일별 이벤트)
- 이벤트 CRUD (생성/참여/모집관리)
- 실시간 참여자 동기화
- 닉네임 기반 게스트 참여
- 이메일 · 카카오 로그인
- 자연어로 일정을 생성 · 수정 · 삭제하는 AI 챗봇

## 주요 구현

### 실시간 참여 상태 동기화

Supabase Realtime으로 변경 신호를 보내고, TanStack Query 캐시를 무효화해 최신 상태를 다시 조회합니다.

### 게스트 사용성을 유지한 인증 · 권한 구조

- 닉네임 기반 게스트 흐름을 유지하면서 Supabase Auth 기반 이메일 · 카카오 OAuth를 추가
- 게스트는 기기 토큰 해시, 회원은 계정, 방장은 그룹 권한으로 일정 수정 · 삭제를 Postgres 함수에서 검증
- RLS로 테이블 직접 접근 차단

### AI API 비용 · 남용 방지

- 요청당 입력 상한 설정 (최근 10턴, 메시지 500자, 일정 60개)
- 로그인 계정과 게스트 IP(해시 저장) 기준 요청 횟수 제한 (1분 10회, 하루 50회)
- 서버리스 인스턴스 간에도 제한이 유지되도록 카운터를 Supabase 함수로 관리

### LLM 오작동을 고려한 자연어 일정 관리

- Claude API Tool Calling으로 자연어를 일정 생성 · 수정 · 삭제 요청으로 구조화
- LLM 결과를 바로 DB에 반영하지 않고, 사용자가 승인한 뒤 실행
- 상대 날짜는 date-fns 기반 로직으로 다시 계산해 보정
- 수정 권한이 없는 일정은 초안 단계에서 거부

## 기술 스택

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS 4
- **State**: Zustand, TanStack Query v5
- **Backend**: Supabase (Auth, PostgreSQL, Realtime)
- **AI**: Anthropic Claude API
- **Utils**: date-fns, lucide-react, nanoid

### 그룹 초대

- 생성 후 `/invite/[code]` 공유
- 참여 후 닉네임 설정

## 📁 프로젝트 구조

```
app/
├── group/[groupId]/  # 그룹 캘린더 페이지
├── api/groups/       # Supabase API
components/
├── calendar/         # 캘린더 UI
├── event/           # 이벤트 카드/폼
hooks/               # TanStack Query hooks
lib/supabase/        # Supabase 클라이언트
```

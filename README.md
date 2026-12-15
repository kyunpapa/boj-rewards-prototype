# BOJ Rewards 리뉴얼 프로토타입

조선미녀 글로벌 공식몰 리워드 페이지 리뉴얼 시안입니다. 구성과 레이아웃은 [LANEIGE Rewards](https://us.laneige.com/pages/rewards)를 기준으로 하고, 내용은 현재 [BOJ Rewards](https://beautyofjoseon.com/pages/rewards) 페이지의 내용을 넣었습니다.

- 호스팅: **GitHub Pages**
- 콘텐츠: **Supabase** (`rewards_copy`, `rewards_items` 테이블) — 아마존 배너 보드와 같은 프로젝트
- 로그인 없이 누구나 열람하는 컨펌용 페이지입니다.
- Supabase에 테이블이 없거나 연결이 안 되면 `js/content.js`의 기본 내용으로 표시됩니다.

```
├─ index.html            리워드 페이지
├─ config.js             Supabase 주소 / anon 키
├─ css/style.css
├─ js/content.js         기본 콘텐츠 (Supabase 시드와 동일)
├─ js/icons.js           아이콘·픽토그램
├─ js/app.js
├─ fonts/                Figtree (OFL)
├─ img/                  배너 프레임, 카드 텍스처, 추천 이미지
└─ supabase/schema.sql   테이블 + 보안 정책 + 시드
```

## 페이지 구성

| 섹션 | 내용 |
|---|---|
| Hero | 리워드 영상 프레임 배너 + 헤더/서브 카피 + Sign Up / Sign In |
| How It Works | 01 Sign Up · 02 Earn Gems · 03 Redeem Gems |
| VIP Tiers | Amber · Jade · Pearl · Sapphire (현재 페이지 표 내용) |
| Ways to Earn Gems | 8개 카드, 마우스 오버(모바일은 탭) 시 설명 + 버튼 |
| Redeem for Rewards | 픽토그램 타일 캐러셀 (제품 2종, 할인 3종) |
| Convert Your Gems | 80 Gems = $5 |
| Refer a Friend | 20% off / 150 Gems |
| FAQ | 6개 아코디언 |

## Supabase 설정 (한 번만)

1. Supabase 대시보드 → **SQL Editor** → `supabase/schema.sql` 전체 붙여넣고 **Run**
   - `rewards_copy`, `rewards_items` 테이블, 보안 정책(누구나 읽기 / 관리자만 쓰기), 현재 페이지 내용 시드가 만들어집니다.
   - 아마존 배너 보드의 `admins` 테이블과 `is_admin()` 함수를 그대로 씁니다.
2. 문구·항목 수정은 Supabase 대시보드 → **Table Editor** → `rewards_copy` / `rewards_items`에서 셀을 직접 고치면 됩니다. 페이지를 새로고침하면 반영됩니다.

## 배포

`main` 브랜치 루트를 GitHub Pages로 배포합니다 (Settings → Pages → Deploy from a branch → `main` / `(root)`).

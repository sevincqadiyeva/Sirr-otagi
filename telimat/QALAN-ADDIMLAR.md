# Qalan addımlar (hamı üçün)

Nilufər: xəritə, Docker, README. Zenfira: inventar, pipeline. Sevinc: oyun, ADR, C4.

## Hissə A. Yoldaşlar öz payını yükləyir (eyni vaxtda ola bilər)

- Nilufər: [Nilufərin səhifəsi](UZV-1.md), oradakı addımlar (1 əmr, 3 PR).
- Zenfira: [Zenfiranın səhifəsi](UZV-2.md), oradakı addımlar (1 əmr, 2 PR).

Sonda [PR siyahısında](https://github.com/sevincqadiyeva/Sirr-otagi/pulls) 8 PR görünür.

## Repo sahibi bir dəfə

[Settings](https://github.com/sevincqadiyeva/Sirr-otagi/settings) → aşağıda **Pull Requests** → **Always suggest updating pull request branches** işarəsini qoyur. Bunsuz **Update branch** düyməsi görünməyə bilər.

## Hissə B. PR-ları sıra ilə qatmaq

Sıranı dəyişməyin. Növbəti PR yalnız əvvəlki qatılandan sonra. Hər PR-da eyni iş:

1. **Müəllif:** PR-ı açır, **Update branch** düyməsi varsa, basır.
2. Yoxlamalar yaşıl olana qədər gözləyir (bir neçə dəqiqə).
3. **Təsdiqləyən:** **Files changed** → oxuyur → **Review changes** → **Approve** → **Submit review**.
4. **Müəllif:** **Merge pull request** → **Confirm merge**.

**Squash** və **Rebase** seçməyin, yalnız adi **Merge pull request**.
1-ci və 2-ci PR-da yaşıl yoxlama hələ olmayacaq: pipeline 3-cü PR ilə gəlir.

---

### 1. ADR, C4 və ssenarilər

Müəllif: **Sevinc**. Təsdiqləyir: **Nilufər**.

[PR-ı aç](https://github.com/sevincqadiyeva/Sirr-otagi/pull/1)

---

### 2. Skelet, baza və Docker

Müəllif: **Nilufər**. Təsdiqləyir: **Zenfira**.

[PR-ı aç](https://github.com/sevincqadiyeva/Sirr-otagi/pulls?q=is%3Apr+head%3Anilufer-skelet)

---

### 3. Pipeline və user story-lər

Müəllif: **Zenfira**. Təsdiqləyir: **Sevinc**.

[PR-ı aç](https://github.com/sevincqadiyeva/Sirr-otagi/pulls?q=is%3Apr+head%3Azenfira-pipeline)

**Qatılandan sonra repo sahibi:** [Rulesets](https://github.com/sevincqadiyeva/Sirr-otagi/settings/rules) → `main` → **Require status checks to pass** → **Add checks** → `lint`, `testler`, `konteyner` → **Save changes**.

---

### 4. Xəritə modulu

Müəllif: **Nilufər**. Təsdiqləyir: **Sevinc**.

[PR-ı aç](https://github.com/sevincqadiyeva/Sirr-otagi/pulls?q=is%3Apr+head%3Anilufer-xerite)

---

### 5. İnventar modulu

Müəllif: **Zenfira**. Təsdiqləyir: **Nilufər**.

[PR-ı aç](https://github.com/sevincqadiyeva/Sirr-otagi/pulls?q=is%3Apr+head%3Azenfira-inventar)

---

### 6. Oyunun 6 qaydası və testləri

Müəllif: **Sevinc**. Təsdiqləyir: **Zenfira**.

[PR-ı aç](https://github.com/sevincqadiyeva/Sirr-otagi/pull/2)

---

### 7. Oyun modulu və API

Müəllif: **Sevinc**. Təsdiqləyir: **Zenfira**.

**Sevinc** Codespace terminalına yazır (əvvəlki PR qatılandan sonra):

```bash
git fetch origin && git switch -c sevinc-oyun origin/main && git cherry-pick -n 84b29c7 && git commit -m "Oyun modulu və API" && git push -u origin sevinc-oyun
```

Sonra: [PR-ı aç](https://github.com/sevincqadiyeva/Sirr-otagi/compare/main...sevinc-oyun?quick_pull=1&title=Oyun%20modulu%20v%C9%99%20API&body=%23%23%20N%C9%99%20d%C9%99yi%C5%9Fdi%0AH%C9%99r%C9%99k%C9%99tl%C9%99r%2C%20HTTP%20API%2C%20oyunlar%20c%C9%99dv%C9%99li%2C%206%20inteqrasiya%20testi%2C%20s%C9%99n%C9%99d.%0A%0A%23%23%20Niy%C9%99%0A%C3%9C%C3%A7%20modul%20birl%C9%99%C5%9Fsin%20v%C9%99%20oyunu%20oynamaq%20m%C3%BCmk%C3%BCn%20olsun.%0A%0A%23%23%20Nec%C9%99%20test%20olundu%0AClaude%20ayr%C4%B1%20m%C3%BChitd%C9%99%20i%C5%9F%C9%99%20sal%C4%B1b%3A%20b%C3%BCt%C3%BCn%20testl%C9%99r%20ke%C3%A7di%20%2841%29.%0A%0A%23%23%20Hans%C4%B1%20hiss%C9%99ni%20AI%20yaz%C4%B1b%0AHam%C4%B1s%C4%B1n%C4%B1%20AI%20%28Claude%29%20yaz%C4%B1b.%0A) → **Create pull request**. Qalanı yuxarıdakı qayda ilə.

---

### 8. API testləri, Semgrep və Trivy

Müəllif: **Zenfira**. Təsdiqləyir: **Sevinc**.

**Zenfira** Codespace terminalına yazır (əvvəlki PR qatılandan sonra):

```bash
git fetch origin && git switch -c zenfira-api-testleri origin/main && git cherry-pick -n 5cdc03a && git commit -m "API testləri, Semgrep və Trivy" && git push -u origin zenfira-api-testleri
```

Sonra: [PR-ı aç](https://github.com/sevincqadiyeva/Sirr-otagi/compare/main...zenfira-api-testleri?quick_pull=1&title=API%20testl%C9%99ri%2C%20Semgrep%20v%C9%99%20Trivy&body=%23%23%20N%C9%99%20d%C9%99yi%C5%9Fdi%0A6%20API%20testi%2C%20pipeline-a%20Semgrep%20v%C9%99%20Trivy%2C%20konteynerd%C9%99n%20pip%20silindi.%0A%0A%23%23%20Niy%C9%99%0AAPI%20cavablar%C4%B1%20v%C9%99%20t%C9%99hl%C3%BCk%C9%99sizlik%20avtomatik%20yoxlan%C4%B1ls%C4%B1n.%0A%0A%23%23%20Nec%C9%99%20test%20olundu%0AClaude%20ayr%C4%B1%20m%C3%BChitd%C9%99%20i%C5%9F%C9%99%20sal%C4%B1b%3A%20b%C3%BCt%C3%BCn%20testl%C9%99r%20ke%C3%A7di%20%2847%29%2C%20Semgrep%20v%C9%99%20Trivy%20t%C9%99mizdir.%0A%0A%23%23%20Hans%C4%B1%20hiss%C9%99ni%20AI%20yaz%C4%B1b%0AHam%C4%B1s%C4%B1n%C4%B1%20AI%20%28Claude%29%20yaz%C4%B1b.%0A) → **Create pull request**. Qalanı yuxarıdakı qayda ilə.

**Qatılandan sonra repo sahibi:** [Rulesets](https://github.com/sevincqadiyeva/Sirr-otagi/settings/rules) → `main` → **Add checks** → `semgrep` → **Save changes**.

---

### 9. Strukturlu loglar

Müəllif: **Sevinc**. Təsdiqləyir: **Nilufər**.

**Sevinc** Codespace terminalına yazır (əvvəlki PR qatılandan sonra):

```bash
git fetch origin && git switch -c sevinc-loglar origin/main && git cherry-pick -n e078d96 && git commit -m "Strukturlu loglar" && git push -u origin sevinc-loglar
```

Sonra: [PR-ı aç](https://github.com/sevincqadiyeva/Sirr-otagi/compare/main...sevinc-loglar?quick_pull=1&title=Strukturlu%20loglar&body=%23%23%20N%C9%99%20d%C9%99yi%C5%9Fdi%0ALoglar%20JSON%20format%C4%B1ndad%C4%B1r%2C%20h%C9%99r%20gedi%C5%9F%20v%C9%99%20r%C9%99dd%20loga%20yaz%C4%B1l%C4%B1r%2C%203%20test.%0A%0A%23%23%20Niy%C9%99%0AOyunda%20n%C9%99%20ba%C5%9F%20verdiyini%20logdan%20tapmaq%20asan%20olsun.%0A%0A%23%23%20Nec%C9%99%20test%20olundu%0AClaude%20ayr%C4%B1%20m%C3%BChitd%C9%99%20i%C5%9F%C9%99%20sal%C4%B1b%3A%20b%C3%BCt%C3%BCn%20testl%C9%99r%20ke%C3%A7di%20%2850%29.%0A%0A%23%23%20Hans%C4%B1%20hiss%C9%99ni%20AI%20yaz%C4%B1b%0AHam%C4%B1s%C4%B1n%C4%B1%20AI%20%28Claude%29%20yaz%C4%B1b.%0A) → **Create pull request**. Qalanı yuxarıdakı qayda ilə.

---

### 10. README

Müəllif: **Nilufər**. Təsdiqləyir: **Zenfira**.

[PR-ı aç](https://github.com/sevincqadiyeva/Sirr-otagi/pulls?q=is%3Apr+head%3Anilufer-readme)

---

### 11. Müdafiə hazırlığı

Müəllif: **Sevinc**. Təsdiqləyir: **Nilufər**.

[PR-ı aç](https://github.com/sevincqadiyeva/Sirr-otagi/pull/3)

---

## Hissə C. Son yoxlama

1. [Actions](https://github.com/sevincqadiyeva/Sirr-otagi/actions): `main`-in son işi yaşıldır.
2. [Yeni Codespace](https://github.com/codespaces/new/sevincqadiyeva/Sirr-otagi) → terminalda:

```bash
docker compose up --build
```

3. **Ports** (Bağlantı Noktaları) → 8000 → ünvanın sonuna `/docs` yazın → README-dəki 7 gedişi oynayın → "qazanıldı".
4. [Commits](https://github.com/sevincqadiyeva/Sirr-otagi/commits/main): üç üzvün də adı görünür.

Qırmızı nəsə görsəniz, heç nəyi söndürməyin, şəklini göndərin.

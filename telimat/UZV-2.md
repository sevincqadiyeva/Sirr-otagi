# Zenfira: sənin payın (inventar modulu, pipeline, user story-lər)

Bunu **öz GitHub hesabınla** et, təxminən 10-15 dəqiqəlik işdir.

**1.** Dəvəti qəbul et: [dəvət](https://github.com/sevincqadiyeva/Sirr-otagi/invitations) → **Accept invitation**.

**2.** [Codespace aç](https://github.com/codespaces/new/sevincqadiyeva/Sirr-otagi): yaşıl **Create codespace** düyməsi. VS Code açılana qədər gözlə. "Bu qovluğa güvənirsən?" soruşsa, güvəndiyini təsdiqlə.

**3.** Aşağıdakı **Terminal** sahəsinə bunu bütöv yapışdır və **Enter** bas:

```bash
git fetch origin && git switch -c zenfira-pipeline origin/main && git checkout 200d684 -- .github .gitignore .pre-commit-config.yaml docs/user-stories.md && git commit -m "Pipeline və user story-lər" && git push -u origin zenfira-pipeline && git switch -c zenfira-inventar origin/main && git cherry-pick -n bd83a2a && git commit -m "İnventar modulu" && git push -u origin zenfira-inventar
```

Sonda `[new branch]` sözü 2 dəfə görünməlidir. Başqa şey yazılsa, şəklini göndər.

**4.** Bu linklərin hər birini aç və yaşıl **Create pull request** düyməsini bas. **Merge** düyməsini hələ basma.

- [Pipeline və user story-lər](https://github.com/sevincqadiyeva/Sirr-otagi/compare/main...zenfira-pipeline?quick_pull=1&title=Pipeline%20v%C9%99%20user%20story-l%C9%99r&body=%23%23%20N%C9%99%20d%C9%99yi%C5%9Fdi%0AGitHub%20Actions%20pipeline%2C%20pre-commit%2C%20PR%20%C5%9Fablonu%2C%208%20user%20story.%20Skelet%20PR-%C4%B1ndan%20sonra%20qat%C4%B1lmal%C4%B1d%C4%B1r.%0A%0A%23%23%20Niy%C9%99%0AH%C9%99r%20d%C9%99yi%C5%9Fiklik%20avtomatik%20yoxlan%C4%B1ls%C4%B1n.%0A%0A%23%23%20Nec%C9%99%20test%20olundu%0APipeline%20fayl%C4%B1n%C4%B1n%20yaz%C4%B1l%C4%B1%C5%9F%C4%B1%20actionlint%20il%C9%99%20yoxlan%C4%B1l%C4%B1b.%20GitHub-da%20ilk%20d%C9%99f%C9%99%20bu%20PR-da%20i%C5%9Fl%C9%99yir.%0A%0A%23%23%20Hans%C4%B1%20hiss%C9%99ni%20AI%20yaz%C4%B1b%0AHam%C4%B1s%C4%B1n%C4%B1%20AI%20%28Claude%29%20yaz%C4%B1b.%0A)
- [İnventar modulu](https://github.com/sevincqadiyeva/Sirr-otagi/compare/main...zenfira-inventar?quick_pull=1&title=%C4%B0nventar%20modulu&body=%23%23%20N%C9%99%20d%C9%99yi%C5%9Fdi%0AOyun%C3%A7u%2C%20%C9%99%C5%9Fyalar%2C%20g%C3%B6t%C3%BCr%C3%BClm%C3%BC%C5%9F%20%C9%99%C5%9Fyalar%3A%20model%2C%20interfeys%2C%20miqrasiya%2C%20testl%C9%99r%2C%20s%C9%99n%C9%99d.%20X%C9%99rit%C9%99%20PR-%C4%B1ndan%20sonra%20qat%C4%B1lmal%C4%B1d%C4%B1r.%0A%0A%23%23%20Niy%C9%99%0AOyun%C3%A7unun%20yeri%20v%C9%99%20%C9%99%C5%9Fyalar%C4%B1%20bir%20modulda%20saxlan%C4%B1ls%C4%B1n.%0A%0A%23%23%20Nec%C9%99%20test%20olundu%0AClaude%20ayr%C4%B1%20m%C3%BChitd%C9%99%20i%C5%9F%C9%99%20sal%C4%B1b%3A%20inventar%C4%B1n%207%20testi%20ke%C3%A7di.%0A%0A%23%23%20Hans%C4%B1%20hiss%C9%99ni%20AI%20yaz%C4%B1b%0AHam%C4%B1s%C4%B1n%C4%B1%20AI%20%28Claude%29%20yaz%C4%B1b.%0A)

**5.** Sevincin PR-larını təsdiqlə. Hər birində: **Files changed** → oxu → **Review changes** → **Approve** → **Submit review**. **Merge** basma.

- [PR #1: ADR, C4 və ssenarilər](https://github.com/sevincqadiyeva/Sirr-otagi/pull/1/files)
- [PR #4: Skelet, baza və Docker](https://github.com/sevincqadiyeva/Sirr-otagi/pull/4/files)
- [PR #5: Xəritə modulu](https://github.com/sevincqadiyeva/Sirr-otagi/pull/5/files)
- [PR #2: Oyunun 6 qaydası](https://github.com/sevincqadiyeva/Sirr-otagi/pull/2/files)
- [PR #3: Müdafiə hazırlığı](https://github.com/sevincqadiyeva/Sirr-otagi/pull/3/files)

**6.** Öz fayllarını oxu. Müdafiədə müəllim inventar modulu, pipeline, user story-lər haqqında səndən soruşacaq.

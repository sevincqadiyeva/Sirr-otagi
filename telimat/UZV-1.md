# Nilufər: sənin payın (xəritə modulu, Docker, README)

Bunu **öz GitHub hesabınla** et, təxminən 10-15 dəqiqəlik işdir.

**1.** Dəvəti qəbul et: [dəvət](https://github.com/sevincqadiyeva/Sirr-otagi/invitations) → **Accept invitation**.

**2.** [Codespace aç](https://github.com/codespaces/new/sevincqadiyeva/Sirr-otagi): yaşıl **Create codespace** düyməsi. VS Code açılana qədər gözlə. "Bu qovluğa güvənirsən?" soruşsa, güvəndiyini təsdiqlə.

**3.** Aşağıdakı **Terminal** sahəsinə bunu bütöv yapışdır və **Enter** bas:

```bash
git fetch origin && git switch -c nilufer-skelet origin/main && git checkout 200d684 -- app migrations/env.py migrations/script.py.mako tests docs/kitabxanalar.md Dockerfile docker-compose.yml alembic.ini pyproject.toml requirements.txt requirements-dev.txt && git commit -m "Skelet, baza və Docker" && git push -u origin nilufer-skelet && git switch -c nilufer-xerite && git cherry-pick -n 94c96b4 && git commit -m "Xəritə modulu" && git push -u origin nilufer-xerite && git switch -c nilufer-readme origin/main && git cherry-pick -n dee4810 && git commit -m "README" && git push -u origin nilufer-readme
```

Sonda `[new branch]` sözü 3 dəfə görünməlidir. Başqa şey yazılsa, şəklini göndər.

**4.** Bu linklərin hər birini aç və yaşıl **Create pull request** düyməsini bas. **Merge** düyməsini hələ basma.

- [Skelet, baza və Docker](https://github.com/sevincqadiyeva/Sirr-otagi/compare/main...nilufer-skelet?quick_pull=1&title=Skelet%2C%20baza%20v%C9%99%20Docker&body=%23%23%20N%C9%99%20d%C9%99yi%C5%9Fdi%0A/health%20%C3%BCnvan%C4%B1%2C%20baza%20qo%C5%9Fulmas%C4%B1%2C%20miqrasiya%20haz%C4%B1rl%C4%B1%C4%9F%C4%B1%2C%20Dockerfile%2C%20docker-compose.yml%2C%20kitabxanalar%20siyah%C4%B1s%C4%B1.%0A%0A%23%23%20Niy%C9%99%0AModullar%C4%B1%20i%C5%9Fl%C9%99y%C9%99n%20bir%20%C9%99sas%C4%B1n%20%C3%BCst%C3%BCn%C9%99%20%C9%99lav%C9%99%20ed%C9%99k.%0A%0A%23%23%20Nec%C9%99%20test%20olundu%0AClaude%20ayr%C4%B1%20m%C3%BChitd%C9%99%20i%C5%9F%C9%99%20sal%C4%B1b%3A%202%20test%20ke%C3%A7di.%0A%0A%23%23%20Hans%C4%B1%20hiss%C9%99ni%20AI%20yaz%C4%B1b%0AHam%C4%B1s%C4%B1n%C4%B1%20AI%20%28Claude%29%20yaz%C4%B1b.%0A)
- [Xəritə modulu](https://github.com/sevincqadiyeva/Sirr-otagi/compare/main...nilufer-xerite?quick_pull=1&title=X%C9%99rit%C9%99%20modulu&body=%23%23%20N%C9%99%20d%C9%99yi%C5%9Fdi%0AOtaqlar%2C%20qap%C4%B1lar%2C%20a%C3%A7%C4%B1lm%C4%B1%C5%9F%20qap%C4%B1lar%3A%20model%2C%20interfeys%2C%20miqrasiya%2C%20testl%C9%99r%2C%20s%C9%99n%C9%99d.%20Skelet%20PR-%C4%B1n%C4%B1n%20%C3%BCst%C3%BCnd%C9%99%20qurulub%2C%20%C9%99vv%C9%99l%20o%20qat%C4%B1lmal%C4%B1d%C4%B1r.%0A%0A%23%23%20Niy%C9%99%0AOyunun%20x%C9%99rit%C9%99si%20bir%20modulda%20saxlan%C4%B1ls%C4%B1n.%0A%0A%23%23%20Nec%C9%99%20test%20olundu%0AClaude%20ayr%C4%B1%20m%C3%BChitd%C9%99%20i%C5%9F%C9%99%20sal%C4%B1b%3A%20x%C9%99rit%C9%99nin%206%20testi%20ke%C3%A7di.%0A%0A%23%23%20Hans%C4%B1%20hiss%C9%99ni%20AI%20yaz%C4%B1b%0AHam%C4%B1s%C4%B1n%C4%B1%20AI%20%28Claude%29%20yaz%C4%B1b.%0A)
- [README](https://github.com/sevincqadiyeva/Sirr-otagi/compare/main...nilufer-readme?quick_pull=1&title=README&body=%23%23%20N%C9%99%20d%C9%99yi%C5%9Fdi%0AREADME%3A%20layih%C9%99%20n%C9%99%20edir%2C%20nec%C9%99%20i%C5%9F%C9%99%20sal%C4%B1n%C4%B1r%2C%20nec%C9%99%20oynan%C4%B1l%C4%B1r%2C%20nec%C9%99%20yoxlan%C4%B1l%C4%B1r.%20Kod%20PR-lar%C4%B1ndan%20sonra%20qat%C4%B1lmal%C4%B1d%C4%B1r.%0A%0A%23%23%20Niy%C9%99%0ALayih%C9%99ni%20ilk%20d%C9%99f%C9%99%20g%C3%B6r%C9%99n%20adam%20onu%20i%C5%9F%C9%99%20sala%20bilsin.%0A%0A%23%23%20Nec%C9%99%20test%20olundu%0AClaude%20README%20%C9%99mrl%C9%99rini%20t%C9%99miz%20n%C3%BCsx%C9%99d%C9%99%20i%C5%9F%C9%99%20sal%C4%B1b.%0A%0A%23%23%20Hans%C4%B1%20hiss%C9%99ni%20AI%20yaz%C4%B1b%0AHam%C4%B1s%C4%B1n%C4%B1%20AI%20%28Claude%29%20yaz%C4%B1b.%0A)

**5.** Digər üzvlərin PR-larını təsdiqlə. [Pull requests](https://github.com/sevincqadiyeva/Sirr-otagi/pulls) → PR → **Files changed** → oxu → **Review changes** → **Approve** → **Submit review**. Sənin təsdiqləyəcəklərin:

- ADR, C4 və ssenarilər (PR #1)
- İnventar modulu
- Strukturlu loglar (sonra açılacaq)
- Müdafiə hazırlığı

**6.** Öz fayllarını oxu. Müdafiədə müəllim xəritə modulu, Docker, README haqqında səndən soruşacaq.

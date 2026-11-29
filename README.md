# webmaster — ana çalışma alanı

Tüm kişisel ve müşteri işleri burada; Claude Code her zaman bu klasörde açılır,
böylece skill'ler ve kurallar her işte geçerli olur. Depo gizli (private) tutulur.

## Klasör düzeni
- `musteriler/<musteri-adi>/` — müşteri işleri
- `kisisel/<is-adi>/` — kişisel işler
- `portfolyo/` — portfolyo sitesi (yayın için ayrı, herkese açık `portfolyo` deposuna taşınacak)
- `.claude/` — skill'ler ve `skills-kayit.md`; `CLAUDE.md` — kurallar

## Claude skill'leri (`.claude/skills/`)
Bu depoyla çalışırken Claude'un kullandığı skill'ler. Her biri eklenmeden önce incelendi.

| Skill | Ne yapar | Kaynak |
|---|---|---|
| `grill-me` + `grilling` | `/grill-me` ile çağrılır; plan netleşene kadar soru sorar | [mattpocock/skills](https://github.com/mattpocock/skills) (MIT) |
| `web-design-guidelines` | Arayüzü erişilebilirlik ve tasarım kurallarına göre denetler | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) (MIT) |
| `seo-audit` | Siteyi Google görünürlüğü için denetler | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (MIT) |
| `canvas-design` | Afiş ve görselleri PNG/PDF olarak tasarlar | [anthropics/skills](https://github.com/anthropics/skills) |

## MCP araçları (`.mcp.json`)
| Araç | Ne yapar | Kaynak |
|---|---|---|
| `playwright` | Claude'un gerçek bir tarayıcıda siteyi açıp test etmesini sağlar | [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) (sürüm 0.0.85) |

Bu klasörde Claude Code ilk açıldığında Playwright'ı kullanmak için onay ister.

## Bilgisayara kurulan eklentiler (depoda değil)
Token tasarrufu için onaylandı; kurulum adımları ve notlar `.claude/skills-kayit.md` dosyasında.
- Plugin: [Ponytail](https://github.com/DietrichGebert/ponytail), [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

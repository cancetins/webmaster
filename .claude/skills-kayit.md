# Skill kaydı

Denetlenen her skill burada. Yeni bir skill gelince önce buraya bak.

## ✅ Kurulu

| Skill | Görev alanı | Kaynak | Not |
|---|---|---|---|
| grill-me + grilling | Planı soru sorarak netleştirme | mattpocock/skills | `/grill-me` ile çağrılır; grilling olmadan çalışmaz |
| web-design-guidelines | Arayüz / erişilebilirlik denetimi | vercel-labs/agent-skills | İnternete bağlanmaz, kurallar içinde |
| seo-audit | Google SEO denetimi | coreyhaines31/marketingskills | Prompt-injection uyarısı içeriyor |
| canvas-design | Afiş, görsel (PNG/PDF) | anthropics/skills | Yazı tipleri içinde |

## 🔌 Kurulu MCP sunucuları (`.mcp.json`)

| Araç | Görev alanı | Kaynak | Not |
|---|---|---|---|
| playwright | Gerçek tarayıcıda siteyi açma, tıklama, form, ekran görüntüsü | microsoft/playwright-mcp (Apache-2.0) | Sürüm sabit: `0.0.85`. Güncellerken önce yeni sürümü incele. Chrome DevTools MCP yerine seçildi |

## 🧩 Onaylanan plugin'ler (kullanıcı Mac'te `/plugin` ile kurar)

Kullanıcı token tasarrufu için tam sürümleri seçti. Depoda değil, Claude Code içinde şu komutlarla kurulur:
`/plugin marketplace add DietrichGebert/ponytail` → `/plugin install ponytail@ponytail`
`/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill` → `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill`

| Plugin | Görev alanı | Kaynak | Not |
|---|---|---|---|
| ponytail | Claude'a az kod yazdırır (token tasarrufu) | DietrichGebert/ponytail (MIT) | Her mesajda küçük bir Node.js hook'u çalışır; görev maliyet kaydını `~/.config/ponytail/band/` altına yazar. Webhook varsayılan olarak boş: dışarı veri gitmez. `/ponytail-review` ile değişiklik incelenir |
| ui-ux-pro-max | Stil, renk paleti, yazı tipi kataloğu | nextlevelbuilder/ui-ux-pro-max-skill (MIT) | 7 skill kurar. Ana skill internete bağlanmaz. `design` skill'indeki logo üretimi paralı API anahtarı ister: anahtar girilmezse kullanılamaz, ücret çıkmaz. `banner-design` canvas-design ile kısmen çakışır |

| claude-code-setup | Projeyi tarayıp otomasyon önerir (salt okunur) | anthropics/claude-plugins-official (resmi) | Geçici: bir kez çalıştır, önerileri denetle, sonra `/plugin uninstall` ile kaldır (her oturuma yük olmasın) |

## 💻 Mac'e kurulan CLI araçları (depoda değil, kullanıcının bilgisayarında)

| Araç | Görev alanı | Kaynak | Not |
|---|---|---|---|

## ⚠️ Kullanıcı kararıyla, kısıtlı kullanım

| Araç | Kaynak | Kurallar |
|---|---|---|
| omniroute | diegosouzapw/OmniRoute (MIT, `npm i -g omniroute`) | Claude önermedi; kullanıcı limit dolunca ücretsiz devam etmek için seçti. Sadece Claude limiti bitince `omniroute launch` ile aç, normal işler düz `claude` ile. Claude aboneliği / Kiro gibi 'tos: avoid' sağlayıcılar BAĞLANMAZ. Gizli bilgi, şifre, müşteri kodu bu yoldan gönderilmez. Kaldırma: `npm uninstall -g omniroute` |

## ⏸️ Sonra bakılacak

| Skill | Kaynak | Neden bekliyor |
|---|---|---|
| claude-mem | thedotmack/claude-mem | Kalıcı hafıza; ama her araç kullanımında hook + arka plan servisi çalışır, özet çıkarmak ve her oturuma bağlam eklemek ek token harcar. Küçük projede CLAUDE.md + kayıt dosyası yetiyor. Çok oturumlu büyük projede tekrar bak |
| task-observer | rebelytics/one-skill-to-rule-them-all (CC BY 4.0) | Her oturumda CLAUDE.md'den yüklenir ve gözlem kaydeder (sürekli token). Kendi rehberi bile 'küçük kurulumda fazla' diyor. Skill kütüphanesi büyüyünce bak |
| graphify | Graphify-Labs/graphify (PyPI `graphifyy`) | Kuruldu, sonra kaldırıldı: genel ~/.claude/CLAUDE.md ile her oturuma yük ekliyor, .md belgelerini işlerken pahalı (~$2.6 ilk çalıştırma). Proje büyüyünce (onlarca kod dosyası) tekrar kur |
| hyperframes (skill + CLI) | heygen-com/hyperframes (Apache-2.0) | Video/reel animasyonu; Node 22 + FFmpeg ister. Video işi başlayınca |
| content-strategy | coreyhaines31/marketingskills | İyi ama SaaS odaklı; iş fikri netleşince |
| pricing | coreyhaines31/marketingskills | Aynı sebep |
| ai-seo | coreyhaines31/marketingskills | Çok büyük, seo-audit ile kısmen çakışıyor |
| video-lens | kar2phi/video-lens | YouTube özeti; Python paketleri kurar, isteğe bağlı dış siteye paylaşım özelliği var |

## ❌ Eklenmedi

| Skill | Kaynak | Neden |
|---|---|---|
| video-use | browser-use/video-use | ElevenLabs API anahtarı (paralı) + ffmpeg gerektirir |
| anti-ui-slop | github/awesome-copilot | Paralı UIZZE hizmetine yönlendiriyor; web-design-guidelines yetiyor |
| find-skills | vercel-labs/skills | Skill'leri sormadan kurmaya yönelik; denetim kuralımıza ters |
| agent-browser | vercel-labs/agent-browser | `npm i -g` ile sistem geneline program kurar; Claude'un tarayıcısı zaten var |
| caveman | juliusbrussee/caveman | Cevapları aşırı kısaltır; öğrenme aşamasında zararlı |
| chrome-devtools-mcp | ChromeDevTools/chrome-devtools-mcp | Kullanıcının açık Chrome'una (Gmail, GitHub oturumları) erişir; Google kullanım istatistiği toplar; Playwright yetiyor |
| perplexity MCP | perplexityai/modelcontextprotocol | Kullandıkça ödemeli API anahtarı; Claude'un kendi web araması yetiyor |
| rtk | rtk-ai/rtk | Kullanıcı istemedi. Her terminal komutuna global hook ile girer; bizim işlerde uzun terminal çıktısı yok |
| headroom | chopratejas/headroom (PyPI headroom-ai) | Tüm trafiği yerel proxy'den geçirir, her seferinde 'headroom wrap claude' ile açmak gerekir, büyük Python/model indirir. Kazancı uzun log/JSON çıktılarında; bizim işlerde yok (RTK ile aynı kategori) |
| frontend-design (eski Mac yedeği) | Anthropic | ui-ux-pro-max + web-design-guidelines ile çakışıyor; tasarım için bunlar yeterli |
| react-best-practices (eski Mac yedeği) | Vercel | Projemiz React değil; ayrıca internetten kural indiren script içeriyor |
| senior-frontend (eski Mac yedeği) | bilinmiyor | 3 Python script'i, genel frontend tavsiyesi; mevcut tasarım skill'leriyle çakışıyor |
| roier-seo (eski Mac yedeği) | bilinmiyor | İçinde hazır node_modules (denetlenemeyen kod); seo-audit ile çakışıyor |
| socialfrog-seo-aeo (eski Mac yedeği) | bilinmiyor | Paralı API anahtarları istiyor; seo-audit ile çakışıyor |
| graphify / genel-CLAUDE.md (eski Mac yedeği) | — | Graphify kaldırıldığı için geri yüklenmedi |
| firecrawl MCP | firecrawl/firecrawl-mcp-server | Çoğu özellik API anahtarı/kredi ister; tek sayfa okumayı Claude zaten yapıyor. Toplu site taramada tekrar bak |

Değerlendirme kaynakları: "Claude Skill Listesi: Kurman Gereken 13 Ücretsiz Skill" (21 Kasım 2026),
"Claude Code MCP araçları: Kod bilmeden kurulum" (22 Kasım 2026),
"Claude Code token tasarrufu için 4 ücretsiz araç" (27 Kasım 2026) — blog yazıları.

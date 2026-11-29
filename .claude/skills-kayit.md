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

## ⏸️ Sonra bakılacak

| Skill | Kaynak | Neden bekliyor |
|---|---|---|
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
| firecrawl MCP | firecrawl/firecrawl-mcp-server | Çoğu özellik API anahtarı/kredi ister; tek sayfa okumayı Claude zaten yapıyor. Toplu site taramada tekrar bak |

Değerlendirme kaynakları: "Claude Skill Listesi: Kurman Gereken 13 Ücretsiz Skill" (21 Kasım 2026),
"Claude Code MCP araçları: Kod bilmeden kurulum" (22 Kasım 2026) — blog yazıları.

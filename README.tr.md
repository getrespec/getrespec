# Respec

[![Son sürüm](https://img.shields.io/github/v/release/getrespec/getrespec?label=release)](https://github.com/getrespec/getrespec/releases)
[![Testler](https://github.com/getrespec/getrespec/actions/workflows/ci.yml/badge.svg)](https://github.com/getrespec/getrespec/actions/workflows/ci.yml)
[![Node.js 20 veya üstü](https://img.shields.io/badge/node-%3E%3D20-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Claude Code, Codex ve Cursor ile çalışır](https://img.shields.io/badge/works%20with-Claude%20Code%20%7C%20Codex%20%7C%20Cursor-3b3aa8)](#başlarken)
[![Lisans: FSL-1.1-ALv2](https://img.shields.io/badge/license-FSL--1.1--ALv2-3b3aa8)](LICENSE.md)

[English](README.md) · **Türkçe**

**Kendi kodlama agent'ının içinde çalışan ücretsiz bir kariyer kursu.**

Respec, yazılımcıların AI Engineer, AI Product Engineer, Forward-Deployed Engineer gibi AI rollerine geçmesine yardım ediyor. Bu klasörü Claude Code, Codex ya da Cursor ile açtığında agent senin öğretmenin oluyor: CV'ni okuyor, gerçek iş ilanlarına bakarak sana uyan rolleri öneriyor ve seçtiğin rolü derslerle, quizlerle ve senin yazdığın kod üzerinden değerlendirdiği uygulamalı ödevlerle öğretiyor. Ne bir site var ne de hesap; ilerlemen kendi bilgisayarında kalıyor.

- **Kimin için:** sıfırdan başlamadan AI çağının bir rolüne geçmek isteyen yazılımcılar.
- **Ne gerekiyor:** bir kodlama agent'ı (Claude Code, Codex ya da Cursor) ve Node.js 20 veya üstü. Respec ücretsiz; dersler zaten kullandığın agent üzerinden ilerliyor.
- **Ne kadar sürer:** plan, bildiklerini atlar. Örnek öğrencinin planı 15 modül ve yaklaşık 85 saat.
- **Senin dilinde:** Türkçe yazarsan Türkçe cevap verir; Almanca ya da İspanyolca yazarsan da öyle.

![Örnek öğrencinin Respec dashboard'u: sıradaki adım (m04 modülünün quizi), %27 ilerleme, %85 quiz ortalaması ve dört modülü tamamlanmış müfredat](docs/images/dashboard.png)

*`examples/learner-demo` klasöründeki örnek öğrencinin dashboard'u.*

## Bir oturum nasıl geçer

Kısaltılmış bir ilk hafta. Komutları kodlama agent'ına yazarsın; agent ilerlemeni `learner/` klasörüne kaydeder.

```
sen    /respec start
agent  learner/cv/ozgecmis.pdf dosyanı okudum: 12 yıllık frontend, React ve TypeScript.
       Önce birkaç soru. Haftada kaç saat ayırabilirsin?
sen    8 saat kadar.
agent  … tek tek altı seviye tespit sorusu …
agent  Bildiklerin: REST API kullanmak, streaming arayüz durumu, TypeScript.
       Kısmen: token ve context, prompt tasarımı. Henüz değil: tool use, RAG, eval.

sen    /respec role
agent  En çok LLM uygulamaları geliştirmek sana uyuyor: kullanıcının gördüğü
       işi çıkarmayı seviyorsun. Bu ailede: AI Engineer, AI Product Engineer, AI Agent Engineer …
sen    Applied AI Engineer.

sen    /respec plan
agent  Planın: önce bir rol haritası, sonra 14 modül, yaklaşık 85 saat. Haftada
       8 saatle 11 hafta civarı. Bildiklerini atlıyor.

sen    /respec next
agent  m00 · Rol haritası: bir Applied AI Engineer gerçekte ne yapar …
```

## Başlarken

```bash
git clone https://github.com/getrespec/getrespec
cd getrespec && claude   # ya da klasörü Codex / Cursor ile aç
```

Sonra:

```
/respec start
```

İstersen önce CV'ni `learner/cv/` klasörüne koy (PDF ya da Markdown). CV yoksa agent onun yerine birkaç soru sorar.

## Nasıl çalışır

1. **Profil** – CV'ni okur ya da sana birkaç soru sorar, ardından kısa bir seviye tespiti yapar.
2. **Rol önerisi** – önce bir yön seçmene yardım eder, yani bir rol ailesi: mevcut rolünün AI ile çalışan hali, LLM uygulamaları geliştirmek, müşteriyle çalışmak, platform ve veri ya da kalite ve güvenlik. Sonra güncel iş ilanı verilerine (`data/market/roles.md`) bakarak o ailenin içindeki rolleri karşılaştırır. Karar veremediysen 1–2 haftalık bir deneme modülü verir.
3. **Müfredat** – nasıl öğrenmek istediğini sorar (hedefin ne, ne kadar derine inmek istiyorsun, örnekler hangi projeden ya da alandan gelsin), rolün tüm becerilerini haritalar ve bildiklerini atlayan bir müfredat çıkarır. Müfredat bir rol haritasıyla başlar: o roldeki insanlar gerçekte ne yapıyor ve her modül bunun neresine oturuyor.
4. **Öğrenme döngüsü** – her modül aynı sırayla ilerler: ders (seçtiğin proje ya da alandan gerçek bir durumla açılır) → senaryo tabanlı quiz → eksik kalan konuların farklı örneklerle yeniden anlatılması → uygulamalı ödev → değerlendirme. Amaç neyi, nerede ve ne zaman kullanacağını bilmek.
5. **Dashboard** – ilerlemeni, zayıf noktalarını ve seviyeni (Çırak → Kalfa → Usta) gösteren, bilgisayarında çalışan bir web uygulaması. Bir modüle tıklayıp dersini okuyabilir, quiz cevaplarına bakabilir, ödev kodunu inceleyebilir ve nasıl değerlendirildiğini görebilirsin.

## Sorular

**Ücretli mi?** Hayır. Yalnızca zaten kullandığın şeyler için ödersin: kodlama agent'ın ve LLM çağıran ödevler için kendi API anahtarın ya da ücretsiz bir yerel model (Ollama). Kullanım koşulları için [Lisans](#lisans) bölümüne bak.

**Bir uygulama mı?** Hayır. Respec, kodlama agent'ının takip ettiği talimatlardan ve verilerden oluşan bir klasör; yanında da bilgisayarında çalışan küçük bir dashboard var. Sertifikalı bir web uygulaması da planlanıyor.

**Verilerim nereye gidiyor?** CV'n, ilerlemen ve çalışmaların `learner/` klasöründe kalır; bu klasör hiçbir zaman git'e eklenmez. Bilgisayarından üç şey çıkar: kodlama agent'ın bu dosyaları herhangi bir projedeki dosyaları okuduğu gibi okur, yani dosyalar o agent'ın koşullarıyla agent'ın model sağlayıcısına gider; LLM çağıran ödevler isteklerini yerel proxy üzerinden `learner/.env` dosyasında ayarladığın sağlayıcıya gönderir (proxy'nin kendisi yalnızca token sayılarını ve süreyi kaydeder); Respec de günde bir kez GitHub'a yeni sürüm olup olmadığını sorar (bkz. [Sürümler ve güncellemeler](#sürümler-ve-güncellemeler)).

**AI biliyor olmam gerekiyor mu?** Hayır, ama kod yazabiliyor olmalısın. Seviye tespiti nerede olduğunu bulur, plan da bildiklerini atlar.

**Neden "Respec"?** Rol yapma oyunlarında *respec*, karakterinin yetenek puanlarını sıfırlayıp onları yeni bir tarza göre yeniden dağıtmak demek. Burada da bildiklerini kaybetmeden yeni bir role göre yeniden kuruyorsun.

## Komutlar

| Komut | Ne yapar |
|---|---|
| `/respec start` | Profilini çıkarır ve seviye tespiti yapar |
| `/respec role` | Sana uyan rolleri önerir |
| `/respec plan` | Birkaç soru sorar ve seçtiğin rol için müfredat hazırlar (ya da mevcut müfredatını günceller) |
| `/respec next` | Sıradaki adımı başlatır (ders, quiz, tekrar, ödev) |
| `/respec submit` | Ödevini değerlendirir |
| `/respec customer` | Müşteriyle çalışılan rollerin bitirme projesinde sanal müşteriyle görüştürür: önce tanışma ve ihtiyaç görüşmesi, sonra demo |
| `/respec dossier` | Geçtiğin bir ödevden iş başvurusu için mülakat dosyası hazırlar |
| `/respec dashboard` | Dashboard'u tarayıcıda açar |
| `/respec update-trends` | Rol ve iş ilanı verilerini internetten günceller |
| `/respec update` | Respec'i en son sürüme günceller |
| `/respec status` | Nerede olduğunu ve sıradaki adımı gösterir |

Özel slash komutu olmayan agent'larda (ör. Codex) `respec start`, `respec next` gibi yazman yeterli.

## Önerilen model ayarları

Derslerin ve değerlendirmelerin kalitesi kullanılan modele bağlı. Bu yüzden repo şu varsayılanlarla geliyor:

| Agent | Dosya | Model | Effort |
|---|---|---|---|
| Claude Code | `.claude/settings.json` | `opus` (şu an Opus 5.5) | `medium` |
| Codex | `.codex/config.toml` | `gpt-6.1-sol` | `medium` |

- Bunlar zorunlu değil, **varsayılan**. Bir oturum içinde Claude Code'da `/model` ve `/effort`, Codex'te `/model` ile değiştirebilirsin.
- Codex proje ayarlarını yalnızca klasöre **güvendiğinde** okur. İlk açılışta sorduğunda klasöre güven.
- Claude Code'da `opus` takma adı her zaman güncel Opus modelini gösterir. Belirli bir sürüme sabitlemek için `"model": "claude-opus-5-5"` yaz.
- Kendi ayarlarını `.claude/settings.local.json` (git'e girmez) ya da `~/.codex/config.toml` içinde tut.

## Dashboard

```bash
node scripts/serve.mjs --open      # http://127.0.0.1:4747
```

İlerlemeni canlı takip eden, salt okunur bir uygulama. Genel bakış sayfasında seviyen, sıradaki adımın, müfredatın, beceri haritan, zayıf noktaların ve LLM kullanımın var. Her modülün sayfasında ders (içindekiler ve etkileşimli görseliyle), quiz geçmişi, ödev, `work/` klasöründeki kodun ve değerlendirme var; değerlendirmedeki kanıtlar doğrudan kodundaki satıra götürür. Sunucu yalnızca kendi bilgisayarından gelen isteklere cevap verir; CV'ni ve `.env` dosyanı asla göstermez.

Uygulama `dashboard/dist` içinde derlenmiş olarak gelir. Üzerinde çalışmak istersen: `cd dashboard && npm install && npm run dev`.

**Terminalde:** `node scripts/tui.mjs` (Node 22 ya da üstü) dashboard'un terminal uygulaması. Agent'ının yanında ikinci bir terminalde ya da bölünmüş bir pencerede açık tut; agent ilerlemeni her kaydettiğinde güncellenir. Genel bakış, müfredat, tekrar ve etkinlik için sekmeler var (`1`–`4`). Ok tuşlarıyla gezin, bir modülün dersini, quizini, ödevini, değerlendirmesini ve dosyalarını açmak için `enter`'a bas. `/` arar, `f` duruma göre süzer, `c` sıradaki komutunu kopyalar, `o` sayfayı web dashboard'da açar, `e` dosyayı açar, `q` çıkar. `--once` genel bakışı bir kez yazdırıp çıkar.

## LLM kullanım kaydı

LLM çağıran ödevler bilgisayarında çalışan küçük bir proxy üzerinden geçer. Böylece sen de değerlendirici de her isteğin kaç token'a ve ne kadar süreye mal olduğunu görebilirsiniz:

```bash
node scripts/llm-proxy.mjs                 # ayrı bir terminalde açık bırak
node scripts/usage-report.mjs              # modül ve model bazında özet
```

SDK'nı `learner/.env` dosyasından proxy'ye yönlendir (resmi SDK'lar bu değişkenleri kendiliğinden okur):

```
OPENAI_BASE_URL=http://localhost:8787/openai/v1
ANTHROPIC_BASE_URL=http://localhost:8787/anthropic
```

OpenRouter (`/openrouter/api/v1`) ve Ollama (`/ollama/v1`) da aynı şekilde çalışır. Proxy yalnızca modeli, token sayılarını ve gecikmeyi kaydeder; prompt'lar, cevaplar ve API anahtarları diske hiç yazılmaz. Toplamları ve her modülün kullanımını dashboard'da görebilirsin.

## Sürümler ve güncellemeler

Kurulu sürüm `package.json` dosyasında yazar; her sürümde nelerin değiştiği [`CHANGELOG.md`](CHANGELOG.md) dosyasında. Sürümler [GitHub'da](https://github.com/getrespec/getrespec/releases) yayınlanır.

Yeni bir sürüm çıktığında agent'ın bunu oturumun başında söyler, dashboard'da da bir bildirim görünür. Kurmak için `/respec update` yaz: agent neler değiştiğini anlatır, repodaki dosyalarda senin yaptığın değişiklik olup olmadığına bakar ve yeni sürümü indirir. Güncelleme `learner/` klasörüne hiç dokunmaz. Elle kontrol etmek istersen: `node scripts/check-update.mjs`.

Kontrol, günde en fazla bir kez GitHub'a en son sürümün ne olduğunu sorar; seninle ya da ilerlemenle ilgili hiçbir bilgi gönderilmez. Kapatmak için `RESPEC_NO_UPDATE_CHECK=1` ortam değişkenini tanımla.

## Gizlilik

CV'n, ilerlemen, ödevlerin ve API anahtarların `learner/` klasöründe kalır. Bu klasör hiçbir zaman git'e eklenmez.

## Geri bildirim

İlk modülünü bitirdiğinde ve her aşamanın sonunda agent, GitHub'da kısa bir geri bildirim formuna giden bir link önerir. Link yalnızca Respec sürümünü ve hedef rolünü doldurur; gerisini sen yazarsın, göndermeye de sen karar verirsin. Kendiliğinden hiçbir şey gönderilmez. İstediğin zaman [issue açabilirsin](https://github.com/getrespec/getrespec/issues/new/choose): bir şey bozulduysa, rolün ya da piyasan eksikse veya genel bir görüşün varsa. Issue'lar herkese açıktır; CV'ni, anahtarlarını ve `learner/` içindeki dosyaları ekleme.

## İlerlemen ve sertifika

`learner/` klasöründeki ilerlemen senin öğrenme kaydın: okuyup değiştirebileceğin düz dosyalar ve onları senin adına agent yazıyor. Bu yüzden bir şeyin kanıtı sayılmaz ve hiçbir sertifika ona dayanmaz. Sertifika (web uygulamasıyla gelecek) Respec'in sunucularında yapılan ayrı bir değerlendirme: bitirme projenin testleri ve eval'leri, kendi tasarım kararlarınla ilgili sorular ve daha önce görmediğin kısa bir görev. Her sertifika, neyin ne zaman değerlendirildiğini herkesin kontrol edebileceği açık bir sayfaya bağlanır.

## Mülakat dosyası

Bir ödevi geçtiğinde agent onu bir mülakat dosyasına çevirmeyi önerir; istersen sonra `/respec dossier` ile de isteyebilirsin. İş başvurusuna ekleyebileceğin bir HTML dosyası ve PDF kopyası çıkar. İlk sayfa ne yaptığını sade bir dille anlatır ve kod okumayan bir İK uzmanının sorabileceği soruları verir. Gerisi teknik mülakatçı için: 3–5 kararın, savunma cevapların, eksikleriyle birlikte değerlendirme, sana sorulabilecek sorular ve en sonda kendi kodundan alıntılar. Hikâyeyi agent yazar; puanlar ve kod doğrudan değerlendirmenden ve `work/` klasöründen gelir, bu yüzden ikisi birbirinden farklı olamaz.

- **Beyana dayalıdır.** Sertifika değil, kendi agent'ının değerlendirmesini gösterir ve sayfa bunu açıkça söyler. Mülakatçılar dosyanın nasıl okunacağını [getrespec.dev/tr/dossier](https://www.getrespec.dev/tr/dossier/) adresinde bulabilir.
- **Paylaşıp paylaşmamak sana kalmış.** Dosya `learner/dossier/` klasörüne yazılır ve kendi başına hiçbir yere gitmez. Oluşturulmadan önce içine girecek her kod alıntısını görürsün. CV'n, `.env` dosyan ve profilin asla kullanılmaz; API anahtarına benzeyen bir şey bulursa renderer dosyayı yazmayı reddeder.
- Script ya da takip içermez ve çevrimdışı açılır. PDF, kendi Chrome ya da Edge tarayıcınla oluşturulur; ikisi de yoksa HTML'i açıp PDF olarak yazdırabilirsin. En alttaki "Respec ile hazırlandı" linki isteğe bağlıdır.
- Nasıl göründüğünü `examples/learner-demo/dossier/` klasöründeki örnekte görebilirsin.

## Gereksinimler

- Bir kodlama agent'ı (Claude Code, Codex, Cursor, …)
- Node.js 20 veya üstü (dashboard sunucusu ve kullanım proxy'si için; `npm install` gerekmez)
- LLM API'si çağıran ödevler için: bir API anahtarı (OpenAI, Anthropic, Google) ya da yerel bir model (Ollama)

## Lisans

Respec'in kaynak kodu okunmaya, çalıştırılmaya ve değiştirilmeye açık; [Functional Source License 1.1, Apache 2.0 Future License](LICENSE.md) (FSL-1.1-ALv2) ile lisanslı. İş yerinde kullanmak ve ekibini eğitmek dahil her amaçla kullanabilirsin; tek bir istisna var: Respec'i ya da ondan yapılmış bir şeyi başkalarına rakip bir ticari ürün veya hizmet olarak sunmak. Her sürüm, yayınlanmasından iki yıl sonra Apache License 2.0 ile de kullanılabilir hale gelir.

Lisans, Respec adını ve logosunu kapsamaz. Telif hakkı 2026 [Haluk Coş](https://github.com/thesurvivor).

## Katkıda bulunmak

Katkılar aynı lisansla kabul edilir.

Testleri `node --test test/*.test.mjs` ile çalıştır. Dashboard'u örnek veriyle denemek için: `node scripts/serve.mjs --learner examples/learner-demo`.

Pull request'inin neyi değiştirdiğini `CHANGELOG.md` dosyasındaki `## [Unreleased]` başlığının altına yaz; CI bunu kontrol eder. Sürüm numarasının nasıl seçildiği ve sürümün nasıl yayınlandığı [`RELEASING.md`](RELEASING.md) dosyasında: bir sürüm pull request'i açılır, merge edildiğinde GitHub sürümü kendiliğinden yayınlanır.

Bu README'nin İngilizce bir sürümü var: [`README.md`](README.md). Birini değiştirdiğinde aynı pull request'te diğerini de güncelle.

Piyasa verileri `data/market/roles.md` dosyasında tutulur ve `/respec update-trends` ile güncellenir. Yeni ülkeler için kaynaklı piyasa notları ekleyen pull request'lere açığız.

Respec her öğrenciye kendi dilinde yazar ve bunu yaparken `data/language/<kod>.md` dosyasındaki yazım rehberine uyar. Rehberler önce agent'ın yazdığı taslaklar olarak başlar, öğrenciler düzelttikçe iyileşir. Respec'i kendi dilinde kullanıyorsan o dilin rehberini gözden geçirmek, yapabileceğin en faydalı katkılardan biri (bkz. `data/language/README.md`).

# Persona – İnsan Odaklı Sosyal Platform

Bu proje, insanları merkeze alan bir sosyal platformun **frontend teması**dır. HTML, CSS, JavaScript ve Bootstrap 5 ile geliştirilmiştir. Responsive ve modern bir tasarım hedeflenir; backend entegrasyonu sonraki aşamada yapılacaktır.

---

## Klasör ve Sayfa Yapısı

```
Persona/
├── index.html                 # Ana sayfa (Akış / Feed)
├── README.md                  # Bu dosya
├── assets/
│   ├── css/
│   │   ├── design-system.css  # Renkler, tipografi, layout değişkenleri
│   │   ├── main.css           # Layout, grid, boş state
│   │   └── components.css      # Kart, buton, badge, navbar, footer
│   ├── js/
│   │   └── main.js            # Ortak davranışlar, tab, beğeni demo
│   └── img/                   # Görseller (ileride)
├── partials/
│   ├── navbar.html            # Ortak navbar (referans)
│   └── footer.html            # Ortak footer (referans)
└── pages/
    ├── explore.html           # Keşfet (trending, filtreler, insanlar)
    ├── profile.html           # Profil (hakkında, postlar, makaleler, medya, aktivite)
    ├── article-reader.html    # Makale okuyucu (içindekiler, yorumlar)
    ├── create-post.html       # Gönderi oluştur
    ├── write-article.html     # Makale yaz (draft, önizleme, yayınla)
    ├── notifications.html     # Bildirimler
    ├── saved.html             # Kaydedilenler / Koleksiyonlar
    ├── settings.html          # Ayarlar (profil, bildirim, gizlilik, premium CTA)
    └── admin.html             # Moderasyon (şikayet kuyruğu, analytics, kurallar)
```

---

## Tasarım Sistemi (Design System)

### Renkler
| Kullanım      | Değişken            | Hex       |
|---------------|---------------------|-----------|
| Primary       | `--color-primary`   | #0B1B3A   |
| Secondary     | `--color-secondary` | #3F51B5   |
| Premium       | `--color-premium`   | #D4AF37   |
| Background    | `--color-background`| #F7F8FA   |
| Card          | `--color-card`      | #FFFFFF   |
| Border        | `--color-border`    | #E5E7EB   |
| Text primary  | `--color-text-primary`  | #111827 |
| Text secondary| `--color-text-secondary`| #6B7280 |
| Success       | `--color-success`   | #16A34A   |
| Warning       | `--color-warning`   | #F59E0B   |
| Danger        | `--color-danger`    | #DC2626   |

### Tipografi
- **Font:** Inter
- **H1:** 36px · **H2:** 28px · **H3:** 20px
- **Body:** 14–16px · **Caption:** 12px
- **Line-height:** 1.5

### Layout
- **Container max:** 1320px
- **Grid:** 12 kolon
- **Card radius:** 16px · **Premium card:** 20px
- **Button radius:** 12px
- **Shadow:** `0 4px 12px rgba(0,0,0,0.05)`

### Bileşen sınıfları
- **Kart:** `.card-persona`, `.card-persona-premium`
- **Buton:** `.btn-persona`, `.btn-persona-primary`, `.btn-persona-secondary`, `.btn-persona-premium`, `.btn-persona-outline`, `.btn-persona-ghost`
- **Rozet:** `.badge-persona`, `.badge-premium`, `.badge-verified`, `.badge-trusted`, `.badge-influential`
- **Avatar:** `.avatar`, `.avatar-sm`, `.avatar-lg`, `.avatar-xl`, `.avatar-premium`
- **Boş state:** `.empty-state`, `.empty-state-icon`, `.empty-state-title`, `.empty-state-text`

---

## Ana Ekranlar – Layout ve Bileşenler

1. **Home / Feed** – Ortada paylaşım kutusu, altında post kartları; sağda trendler ve takip önerileri.
2. **Explore** – Sekmeler (Trending, En İçerikler, Kategoriler, İnsanlar), filtreler, içerik grid’i, sidebar’da haftanın yükselenleri.
3. **Profile** – Kapak + avatar + istatistikler, sekmeler (Hakkında, Postlar, Makaleler, Medya, Aktivite), rozetler.
4. **Article Reader** – Kapak görseli, yazar bilgisi, başlık, içindekiler, makale gövdesi, beğeni/yorum/kaydet, yorum listesi.
5. **Create Post** – Metin alanı, opsiyonel görsel, hashtag, Paylaş/İptal.
6. **Write Article** – Kapak, başlık, rich text (markdown hissi), seri, okuma süresi, Taslak / Önizleme / Yayınla.
7. **Notifications** – Bildirim listesi (beğeni, yorum, takip, mention).
8. **Saved** – Sekmeler (Tümü, Postlar, Makaleler, Koleksiyonlar), kaydedilen kartlar.
9. **Settings** – Profil düzenleme, bildirim/gizlilik anahtarları, Premium CTA, hesap.
10. **Admin** – Şikayet kuyruğu, analytics özeti, topluluk kuralları.

---

## Microcopy (Metinler)

- **Boş akış:** "Henüz keşfedecek içerik yok. Takip etmeye başla."
- **Premium CTA:** "Daha görünür olmak ister misin?"
- **Kaydet başarı:** "Koleksiyonuna eklendi"
- **Şikayet başarı:** "İnceleme için alındı"

---

## Çalıştırma

Statik HTML olduğu için herhangi bir sunucuda veya doğrudan dosya açılarak çalıştırılabilir. Önerilen: canlı önizleme için VS Code Live Server veya `npx serve .` (proje kökünde).

```bash
cd Persona
npx serve .
```

Tarayıcıda `http://localhost:3000` (veya gösterilen port) açılır; `index.html` ana akış sayfasıdır.

---

## Varsayımlar

- Tüm sayfalar tek sayfa uygulaması değil, ayrı HTML dosyalarıdır; navigasyon linklerle yapılır.
- Görseller şu an placeholder (ui-avatars.com, picsum.photos); backend’de gerçek medya kullanılacak.
- Formlar submit edilmiyor; butonlar demo amaçlı alert veya yönlendirme yapıyor.
- Premium/Verified rozetleri tasarımda gösterilir; backend’de kullanıcı tipine göre dinamiklenecek.
- Mobilde navbar için hamburger menü CSS ile hazır; istenirse Bootstrap collapse ile genişletilebilir.

---

## Sonraki Adımlar (Backend)

- Kullanıcı ve oturum yönetimi
- Profil CRUD, post/makale CRUD
- Beğeni, yorum, takip, kaydetme API’leri
- Reputation score hesaplama
- Moderasyon kuyruğu ve raporlama
- Premium abonelik ve analytics

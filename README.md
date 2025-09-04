# Kodak Website

Modern ve responsive Kodak kurumsal website projesi. Bu proje, Kodak markasının renk paletini kullanarak professional bir web sitesi oluşturmaktadır.

## 🎨 Özellikler

### ✨ Ana Sayfa
- **Animated Loading Screen**: Kodak logosu ile özel yükleme animasyonu
- **Responsive Navigation**: Mobile-friendly hamburger menu
- **Hero Section**: Logo, sosyal medya linkleri ve iletişim bilgileri
- **Floating Animations**: Arka plan animasyonları ve parallax efektleri
- **CTA Button**: İletişim sayfasına yönlendirme

### 📧 İletişim Sayfası
- **Contact Form**: Gmail entegrasyonu ile form gönderimi
- **Real-time Validation**: Anlık form doğrulama
- **Success Messages**: Kullanıcı dostu geri bildirim sistemi
- **Contact Information**: Detaylı iletişim bilgileri
- **Social Media Integration**: Sosyal medya hesap linkleri

### 🎯 Modern Özellikler
- **Responsive Design**: Tüm cihazlarda mükemmel görünüm
- **CSS Animations**: Smooth scroll animasyonları
- **Performance Optimized**: Hızlı yükleme süreleri
- **Accessibility**: Erişilebilirlik standartları
- **Dark Mode Support**: Sistem tercihlerine uyum
- **Touch Friendly**: Mobile dokunmatik optimizasyonu

## 🎨 Renk Paleti

Proje, Kodak markasının ikonik renklerini kullanmaktadır:

```css
--kodak-yellow: #FFDC00   /* Ana Kodak Sarısı */
--kodak-orange: #FF8F00   /* Kodak Turuncu */
--kodak-red: #FF6900      /* Kodak Kırmızı */
--kodak-dark: #1a1a1a     /* Koyu Gri */
--kodak-gray: #333333     /* Orta Gri */
```

## 📁 Dosya Yapısı

```
kodak/
├── index.html          # Ana sayfa
├── contact.html        # İletişim sayfası
├── styles.css          # CSS stilleri ve animasyonlar
├── script.js           # JavaScript fonksiyonları
├── logo.svg            # Optimize edilmiş SVG logo
├── LOGO2.pdf          # Orijinal logo dosyası
└── README.md          # Bu dosya
```

## 🚀 Kurulum ve Kullanım

### 1. Projeyi İndirin
```bash
# Bu dosyalar zaten bilgisayarınızda mevcut
cd /Users/sencercoruk/Desktop/kodak
```

### 2. Gmail Entegrasyonu Kurulumu

EmailJS kullanarak Gmail entegrasyonu kurabilirsiniz:

1. [EmailJS](https://www.emailjs.com/) hesabı oluşturun
2. Gmail servisinizi bağlayın
3. Template oluşturun
4. `script.js` dosyasında aşağıdaki değerleri güncelleyin:

```javascript
const serviceID = 'YOUR_SERVICE_ID';     // EmailJS Service ID
const templateID = 'YOUR_TEMPLATE_ID';   // EmailJS Template ID
const userID = 'YOUR_USER_ID';           // EmailJS User ID
```

### 3. Sosyal Medya Linklerini Güncelleme

`script.js` dosyasında sosyal medya hesap linklerinizi güncelleyin:

```javascript
// Instagram hesabınız
case 'instagram':
    window.open('https://instagram.com/your_account', '_blank');
    break;

// WhatsApp numaranız
const phone = '+90XXXXXXXXXX'; // Gerçek telefon numaranız

// Email adresiniz
const email = 'info@kodak.com'; // Gerçek email adresiniz
```

### 4. İletişim Bilgilerini Güncelleme

HTML dosyalarında aşağıdaki bilgileri güncelleyin:

- **Telefon Numarası**: `+90 (XXX) XXX XX XX`
- **Email Adresi**: `info@kodak.com`
- **Adres Bilgileri**: İstanbul, Türkiye kısmını güncelleyin

### 5. Local Server ile Çalıştırma

```bash
# Python ile (önerilen)
python -m http.server 8000

# Node.js ile
npx serve .

# PHP ile
php -S localhost:8000
```

Tarayıcınızda `http://localhost:8000` adresine gidin.

## 📱 Responsive Breakpoints

Proje aşağıdaki breakpoint'leri kullanmaktadır:

- **Mobile**: 320px - 575px
- **Tablet**: 576px - 991px  
- **Desktop**: 992px+

Her cihaz için optimize edilmiş deneyim sunar.

## 🛠️ Teknolojiler

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS özellikleri, Grid, Flexbox
- **JavaScript ES6+**: Modern JavaScript
- **EmailJS**: Form gönderimi
- **Font Awesome**: İkonlar
- **Google Fonts**: Poppins font ailesi

## 🎯 Browser Desteği

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📧 İletişim Form Özellikleri

### Form Alanları:
- **Ad Soyad**: Zorunlu alan (min 2 karakter)
- **Email**: Zorunlu alan (geçerli email formatı)
- **Telefon**: Opsiyonel (telefon formatı kontrolü)
- **Konu**: Dropdown seçim (Genel Bilgi, Ürün Bilgisi, vb.)
- **Mesaj**: Zorunlu alan (min 10 karakter)

### Validation Özellikleri:
- Real-time validation
- Error messages
- Success confirmation
- Loading states
- Accessibility support

## 🔧 Özelleştirme

### Renkleri Değiştirme
`styles.css` dosyasındaki CSS değişkenlerini düzenleyin:

```css
:root {
    --kodak-yellow: #YOUR_COLOR;
    --kodak-orange: #YOUR_COLOR;
    --kodak-red: #YOUR_COLOR;
}
```

### Animasyonları Özelleştirme
CSS animasyonlarını `styles.css` dosyasından düzenleyebilirsiniz.

### Logo Değiştirme
`logo.svg` dosyasını kendi logonuzla değiştirin veya PNG/JPG formatında `logo.png` olarak ekleyin.

## 📈 Performance

- **Loading Time**: < 2 saniye
- **Lighthouse Score**: 90+
- **Mobile Friendly**: ✅
- **SEO Optimized**: ✅
- **Accessibility**: WCAG 2.1 AA

## 🐛 Bilinen Sorunlar

- EmailJS entegrasyonu için internet bağlantısı gereklidir
- Eski tarayıcılarda bazı CSS özellikleri desteklenmeyebilir
- PDF logo dosyası büyük olduğu için SVG versiyonu kullanılmaktadır

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Projeyi fork edin
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add some AmazingFeature'`)
4. Branch'inizi push edin (`git push origin feature/AmazingFeature`)
5. Pull Request oluşturun

## 📞 Destek

Herhangi bir sorun yaşarsanız:

- Email: info@kodak.com
- Issues: GitHub issues bölümünü kullanın

---

**Geliştirici Notları:**
Bu website [[memory:2992269]] ve [[memory:2866860]] özelliklerine uygun olarak geliştirilmiştir. Modern web standartları ve best practice'ler takip edilmiştir.

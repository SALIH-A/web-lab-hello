# CSS Kararları

## 1. Breakpoint Seçimi
- **Neden 640px ve 1024px seçtim?**
  640px, tablet boyutlarının başlangıcını (çoğunlukla dikey tabletler) temsil ettiği için seçilmiştir. 1024px ise dizüstü bilgisayarlar ve yatay tablet boyutlarına karşılık gelmektedir.
- **İçeriğim bu noktalarda nasıl değişiyor?**
  640px ve altı (mobil) genişlikte tüm elemanlar dikey olarak (%100 genişlikte) alt alta yığılırken; 640px'ten itibaren "Hakkımda" yan yana (flex-direction: row) diziliyor, beceriler ve iletişim formu daha uyumlu bir yerleşime geçiyor. 1024px ve üzerinde ise en büyük genişlik (max-width) sınırlaması uygulanarak elemanlar rahat bir tasarıma kavuşuyor.

## 2. Layout Tercihleri
- **Header için neden Flexbox seçtim?**
  Header (Logo sol, Navigasyon sağ) gibi tek eksende (yatay ve dikey hizalama) çalışabilen daha pratik, tek boyutlu bir yapı Flexbox'a tam olarak uyduğu için Flexbox tercih ettim.
- **Proje kartları için neden Grid seçtim?**
  Projeler, hem satırlar hem de sütunlar bazında iki eksenli (2D) yerleşime sahip bir galeri yapısındadır. Yeni kart eklendiğinde aynı boyutta düzgün bir ızgarada yerleşmesini sağlamak Grid ile çok daha kolaydır.
- **auto-fit mi auto-fill mi kullandım, neden?**
  `auto-fit` kullandım; çünkü içerik boş kolonlarda sınırlı kalmak yerine tüm genişliği doldursun (ekran büyüdükçe mevcut kartlara daha fazla alan tahsis edilsin ve daha şık görünsün) istedim.

## 3. Design Tokens
- **Hangi renk paletini seçtim ve neden?**
  Koyu tema tercih ettim; koyu arka plan (`#0a0a1a`) ve modernliği hissettiren mor (`#7c5cfc`) - turkuaz (`#00d4aa`) degrade vurguları kullanılarak profesyonellik ve teknolojiyi ön plana çıkardım.
- **Spacing skalasını nasıl belirledim?**
  Tasarımda tutarlılık sağlamak amacıyla 8px (0.5rem) baz alınarak katları üzerinden `--space-xs` değerinden `--space-4xl` değerine varan bir ritim kullandım.
- **Fluid typography için clamp değerlerini nasıl ayarladım?**
  Minimum boyutu okunabilirlik sınırı kabul ettiğim rem cinsinden değer, maksimum boyutu tasarım sınırı olarak belirledim. Bu sayede `calc(min-size + viewport-width-multiplier)` ile kullanıcıların ekranları büyüyüp küçüldükçe ara adımlara takılmadan yumuşak, sürekli bir font değişimi sağlamasını hedefledim. (Örn: `clamp(1rem, 0.9rem + 0.5vw, 1.125rem)`)

## 4. Responsive Stratejiler
- **Mobile-first yaklaşımını nasıl uyguladım?**
  Medya sorguları kullanmaksızın (en üstte) sadece tek sütun ve varsayılan (dar viewport) CSS yazdım. Ekran genişledikçe (`@media (min-width: 640px)` vb.) ek kuralları devreye girerek yeni ve karmaşık kolon/satır yapılarını "üzerine inşa ettim".
- **Hangi elemanlar breakpoint'lerde değişiyor?**
  Menü ikon yapısı, navigasyon liste dizilimi (`direction`), Proje kartları grid oranı, form elmanlarının yayılışı ve Hakkımda (fotoğraf-metin akışı) kısmı köklü breakpoint değişikliklerine uğramaktadır. 
- **Görsel boyutları nasıl yönettim?**
  Tüm resimler için genel amaçlı `max-width: 100%; height: auto;` uygulayarak resimlerin kendi containerlarından taşmasını engelledim. `object-fit: cover` sayesine ise estetik olarak görsellerin kutularına bozulmadan sığmasını sağladım.

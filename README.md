# 🌍 Web Tabanlı Turizm Platformu

## Proje Amacı
- Türkiye’deki turistik bölgelerde ziyaretçi yoğunluğunu tahmin etmek.  
- Ekoturizm ve sürdürülebilir gezi rehberi sunmak.  
- Hava durumu ve popüler saat bilgilerine göre en uygun ziyaret zamanını göstermek.  

## Özellikler
- **Harita ve Markerlar:** Leaflet.js ve OpenStreetMap ile interaktif harita; yoğunluk renk kodları (Yeşil: düşük, Turuncu: orta, Kırmızı: yüksek).  
- **Ziyaretçi Yoğunluğu:** Rastgele simülasyon ile doluluk yüzdesi ve durum göstergesi.  
- **Konum ve Arama:** Nominatim API ile koordinat veya isim araması.  
- **Wikipedia Entegrasyonu:** Kısa açıklama ve görsel gösterimi, yoksa placeholder.  
- **Hava Durumu:** OpenWeatherMap simülasyonu ile sıcaklık, nem, rüzgar ve ikonlar.  
- **Popüler Lokasyonlar:** Grid formatında kartlar, görsel ve status badge ile.  
- **Responsive & Animasyon:** Mobil uyumlu tasarım, pulse marker animasyonu, hover efektleri.  

## Dosya Yapısı
- project-root/
  - index.html → Ana sayfa
  - css/
    - styles.css → Stil dosyası
  - js/
    - app.js → Uygulama ve harita mantığı
  - README.md → Proje dokümantasyonu

## Kurulum ve Kullanım
1. Projeyi indirin veya klonlayın.  
2. `index.html` dosyasını tarayıcıda veya VS Code Live Server ile açın.  
3. Haritada tıklayarak veya arama çubuğuna koordinat/isim girerek detayları görüntüleyin.  
4. Popüler lokasyon kartları ile hızlı erişim; detay panelini kapatmak için **Kapat** butonu.  

## Teknolojiler

| Katman       | Teknoloji / API              | Kullanım Amacı                       |
|--------------|-----------------------------|-------------------------------------|
| Frontend     | HTML5, CSS3, JS             | Arayüz ve interaktif kullanıcı deneyimi |
| Harita       | Leaflet.js, OpenStreetMap   | Turistik alanların görselleştirilmesi |
| Geocoding    | Nominatim API               | Koordinat ↔ yer adı dönüşümü         |
| Bilgi API    | Wikipedia REST API          | Konum açıklaması ve görsel           |
| Hava Durumu  | OpenWeatherMap (simülasyon)| Hava durumu göstergesi               |
| Yoğunluk     | Rastgele & simülasyon       | Ziyaretçi yoğunluğu tahmini          |

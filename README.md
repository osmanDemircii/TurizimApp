#Web Tabanli Turizm Platformu 

Proje Amacı

Türkiye’deki turistik bölgelerdeki ziyaretçi yoğunluğunu tahmin etmek.

Kullanıcılara ekoturizm ve sürdürülebilir gezi rehberi sunmak.

Hava durumu ve popüler saat bilgilerinden yola çıkarak tahmini en uygun ziyaret saatlerini göstermek.

Mevcut Özellikler

Harita ve Lokasyon Görselleştirme

Leaflet.js ile interaktif harita, OpenStreetMap altlığı.

Markerlar renk kodlu: Yeşil (düşük yoğunluk), Turuncu (orta), Kırmızı (yüksek).

Haritaya tıklayınca detaylı lokasyon bilgisi açılıyor.

Ziyaretçi Yoğunluğu Tahmini

Marker bazlı yoğunluk simülasyonu (rastgele, gerçek veri entegrasyonu ileride eklenebilir).

Yoğunluk yüzdesi ve durum metni (“Uygun”, “Orta”, “Yoğun”) gösteriliyor.

Doluluk barı ve renkli gösterim ile görselleştirme.

Konum Bilgisi ve Arama

Nominatim API kullanarak koordinattan veya isimden konum tespiti.

Koordinat veya isim girerek arama yapılabiliyor.

Arama sonrası marker ekleniyor ve detaylar güncelleniyor.

Wikipedia Entegrasyonu

Konumla ilgili kısa açıklama ve görsel çekiliyor.

Açıklama yoksa veya görsel bulunamazsa placeholder kullanılıyor.

Hava Durumu

OpenWeatherMap API simülasyonu (rastgele veriler).

Sıcaklık, nem, rüzgar, görüş mesafesi ve ikonik görselle gösterim.

Öneriler / Rehberlik

Tahmini en uygun ziyaret saatleri ve bekleme süreleri.

Bilgilendirici notlar ve uyarılar.

Popüler Destinasyonlar

Popüler lokasyonlar grid formatında gösteriliyor.

Wikipedia görseli varsa gösteriliyor.

Status badge ve sıcaklık simülasyonu eklenmiş.

Responsive Tasarım

Mobil uyumlu navbar ve arama alanı.

Gridler ve kartlar ekran boyutuna göre uyumlu.

Animasyon ve Stil

Markerlar için pulse animasyonu.

Kart ve detay kutular için hover efektleri.

Modern renk paleti ve gölge kullanımı.

Dosya Yapısı (Mevcut)
project-root/
│
├─ index.html           # Ana sayfa
├─ css/
│  └─ styles.css        # Stil dosyası
├─ js/
│  ├─ app.js            # Uygulama başlatma
└─ README.md

Teknik Özellikler
Katman	Teknoloji / API	Kullanım Amacı
Frontend	HTML5, CSS3, JS	Arayüz ve interaktif kullanıcı deneyimi
Harita	Leaflet.js, OpenStreetMap	Turistik alanların görselleştirilmesi
Geocoding	Nominatim API	Koordinat ↔ yer adı dönüşümü
Bilgi API	Wikipedia REST API	Konum açıklaması ve görsel
Hava Durumu	OpenWeatherMap (simülasyon)	Hava durumu göstergesi
Yoğunluk	Rastgele & simülasyon	Ziyaretçi yoğunluğu tahmini

🚀 Kurulum ve Kullanım
Proje dosyalarını bilgisayarınıza indirin veya klonlayın.
index.html dosyasını VS Code Live Server veya herhangi bir tarayıcı ile açın.
Haritada bir noktaya tıklayarak veya arama çubuğuna koordinat/yer adı girerek bölge bilgilerini görüntüleyin.
Popüler lokasyon kartlarına tıklayarak ilgili bölgeye hızlıca gidebilir ve detayları inceleyebilirsiniz.
Detay panelini kapatmak için Kapat butonuna basabilirsiniz.

Mevcut Durumda Eksikler / İleride Eklenebilecekler

OpenWeatherMap API gerçek entegrasyonu (API key ile).

Google Places API ile gerçek popüler saat verisi.

Kullanıcı yorum ve geri bildirim sistemi.

Canlı trafik veya kalabalık verisi (sensör veya üçüncü parti API).

Multi-dil desteği.

Harita üzerinde rota önerileri veya gezi planlayıcı.


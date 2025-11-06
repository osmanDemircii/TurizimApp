// Global değişkenler
let map;
let currentMarker;
let selectedLocation = null;

// Örnek turistik lokasyonlar
const touristLocations = [
    {
        id: 1,
        name: 'Anıtkabir',
        lat: 39.9256,
        lng: 32.8380,
        occupancy: 100,
        status: 'low'
    },
    {
        id: 2,
        name: 'Sagalassos Antik Kenti',
        lat: 37.6767,
        lng: 30.5167,
        occupancy: 60,
        status: 'low'
    },
    {
        id: 3,
        name: 'Samsun Atatürk Anıtı',
        lat: 41.2891, 
        lng: 36.3365,
        occupancy: 70,
        status: 'low'
    }
];

// Sayfa yüklendiğinde
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    setupEventListeners();
    loadPopularLocations();
});

// Haritayı başlat
function initializeMap() {
    map = L.map('map').setView([37.5, 30.0], 8);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);
    
    // Haritaya tıklama eventi
    map.on('click', handleMapClick);
    
    // Örnek lokasyonları haritaya ekle
    touristLocations.forEach(location => {
        addMarker(location.lat, location.lng, location.name, location.status, location.occupancy);
    });
}

// Haritaya marker ekle
function addMarker(lat, lng, name, status, occupancy) {
    const color = getStatusColor(status);
    
    const icon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="
            width: 30px;
            height: 30px;
            background-color: ${color};
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            animation: pulse 2s infinite;
        "></div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });
    
    const marker = L.marker([lat, lng], { icon })
        .addTo(map)
        .bindPopup(`<b>${name}</b><br>Yoğunluk: %${occupancy}`);
    
    marker.on('click', function() {
        handleLocationSelect(lat, lng, name);
    });
}

// Haritaya tıklandığında
async function handleMapClick(e) {
    const lat = e.latlng.lat;
    const lng = e.latlng.lng;
    
    console.log(`Tıklanan koordinat: ${lat}, ${lng}`);
    
    // Mevcut marker'ı kaldır
    if (currentMarker) {
        map.removeLayer(currentMarker);
    }
    
    // Yeni marker ekle
    currentMarker = L.marker([lat, lng], {
        icon: L.divIcon({
            className: 'custom-marker',
            html: `<div style="
                width: 35px;
                height: 35px;
                background-color: #3b82f6;
                border: 4px solid white;
                border-radius: 50%;
                box-shadow: 0 3px 12px rgba(0,0,0,0.4);
                animation: pulse 1.5s infinite;
            "></div>`,
            iconSize: [35, 35],
            iconAnchor: [17.5, 17.5]
        })
    }).addTo(map);
    
    // Nominatim API ile yer adını al
    await getLocationNameFromCoordinates(lat, lng);
}

// Nominatim API kullanarak koordinattan yer adı al
async function getLocationNameFromCoordinates(lat, lng) {
    showLoading();
    
    try {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1&accept-language=tr`;
        
        const response = await fetch(url);
        const data = await response.json();
        
        console.log('Nominatim Response:', data);
        
        // Yer adını belirle
        let locationName = data.display_name;
        
        // Daha kısa bir isim için öncelik sırası
        if (data.address) {
            locationName = data.address.tourism ||
                          data.address.attraction ||
                          data.address.city ||
                          data.address.town ||
                          data.address.village ||
                          data.address.county ||
                          data.address.state ||
                          locationName;
        }
        
        // Lokasyon bilgilerini göster
        displayLocationInfo(lat, lng, locationName, data);
        
    } catch (error) {
        console.error('Nominatim API Hatası:', error);
        alert('Konum bilgisi alınırken bir hata oluştu. Lütfen tekrar deneyin.');
        hideLocationDetails();
    }
}

// Lokasyon bilgilerini göster
async function displayLocationInfo(lat, lng, name, nominatimData) {
    selectedLocation = { lat, lng, name, nominatimData };
    
    // UI'ı güncelle
    document.getElementById('instructions').style.display = 'none';
    document.getElementById('locationDetails').style.display = 'block';
    
    document.getElementById('locationName').textContent = name;
    document.getElementById('locationCoords').textContent = `Koordinat: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    
    // Rastgele yoğunluk değeri (gerçek projede API'den gelecek)
    const occupancy = Math.floor(Math.random() * 100);
    const status = occupancy < 40 ? 'low' : occupancy < 70 ? 'medium' : 'high';
    updateOccupancy(occupancy, status);
    
    // Wikipedia açıklamasını al
    await fetchWikipediaDescription(name);
    
    // Hava durumunu al
    await fetchWeatherData(lat, lng);
    
    // Önerileri güncelle
    updateRecommendations(occupancy);
}
// Wikipedia'dan açıklama ve görsel al
async function fetchWikipediaDescription(locationName) {
    const wikiDescElement = document.getElementById('wikiDescription');
    const locationImageElement = document.getElementById('locationImage');
    
    wikiDescElement.innerHTML = '<div class="loading-spinner"></div>';
    
    try {
        // İsmi temizle ve Wikipedia için hazırla
        const cleanName = locationName.split(',')[0].trim();
        const wikiTitle = cleanName.replace(/ /g, '_');
        
        const url = `https://tr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`;
        
        const response = await fetch(url);
        const data = await response.json();
        
        // Görsel varsa güncelle
        if (data.thumbnail && data.thumbnail.source) {
            locationImageElement.innerHTML = `
                <img src="${data.thumbnail.source}" 
                     alt="${data.title}" 
                     style="width: 100%; height: 100%; object-fit: cover;"
                     onerror="this.parentElement.innerHTML='<div class=\\'image-placeholder\\'>📍</div>'"
                />
            `;
        } else if (data.originalimage && data.originalimage.source) {
            // Thumbnail yoksa orijinal görseli kullan
            locationImageElement.innerHTML = `
                <img src="${data.originalimage.source}" 
                     alt="${data.title}" 
                     style="width: 100%; height: 100%; object-fit: cover;"
                     onerror="this.parentElement.innerHTML='<div class=\\'image-placeholder\\'>📍</div>'"
                />
            `;
        } else {
            locationImageElement.innerHTML = '<div class="image-placeholder">📍</div>';
        }
        
        // Açıklama varsa güncelle
        if (data.extract) {
            wikiDescElement.innerHTML = `
                <p>${data.extract}</p>
                <div style="margin-top: 0.5rem; font-size: 0.75rem; color: #9ca3af; display: flex; align-items: center; gap: 0.25rem;">
                    <span>ℹ️</span>
                    <span>Kaynak: Wikipedia</span>
                </div>
            `;
        } else {
            wikiDescElement.innerHTML = '<p>Bu bölge hakkında Wikipedia açıklaması bulunamadı.</p>';
        }
    } catch (error) {
        console.error('Wikipedia API Hatası:', error);
        wikiDescElement.innerHTML = '<p>Wikipedia bilgisi yüklenirken bir hata oluştu.</p>';
        locationImageElement.innerHTML = '<div class="image-placeholder">📍</div>';
    }
}

// Hava durumu bilgisini al (OpenWeatherMap API - demo için simüle edildi)
async function fetchWeatherData(lat, lng) {
    // Gerçek projede API key ile kullanılacak
    // const apiKey = 'YOUR_OPENWEATHERMAP_API_KEY';
    // const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${apiKey}&units=metric&lang=tr`;
    
    // Demo için rastgele veriler
    const temp = Math.floor(Math.random() * 15) + 15;
    const conditions = ['Güneşli', 'Bulutlu', 'Yağmurlu'];
    const condition = conditions[Math.floor(Math.random() * conditions.length)];
    const humidity = Math.floor(Math.random() * 40) + 40;
    const windSpeed = Math.floor(Math.random() * 20) + 5;
    
    document.getElementById('weatherTemp').textContent = `${temp}°C`;
    document.getElementById('weatherCondition').textContent = condition;
    document.getElementById('weatherHumidity').textContent = `${humidity}%`;
    document.getElementById('weatherWind').textContent = `${windSpeed} km/s`;
    document.getElementById('weatherVisibility').textContent = '10 km';
    
    // İkon güncelle
    const weatherIcon = document.getElementById('weatherIcon');
    if (condition === 'Güneşli') {
        weatherIcon.textContent = '☀️';
    } else if (condition === 'Bulutlu') {
        weatherIcon.textContent = '☁️';
    } else {
        weatherIcon.textContent = '🌧️';
    }
}

// Yoğunluk bilgilerini güncelle
function updateOccupancy(occupancy, status) {
    const color = getStatusColor(status);
    const statusText = getStatusText(status);
    
    document.getElementById('occupancyValue').textContent = `%${occupancy}`;
    document.getElementById('occupancyValue').style.color = color;
    document.getElementById('occupancyStatus').textContent = statusText;
    document.getElementById('occupancyStatus').style.color = color;
    
    const progressBar = document.getElementById('occupancyProgress');
    progressBar.style.width = `${occupancy}%`;
    progressBar.style.backgroundColor = color;
}

// Önerileri güncelle
function updateRecommendations(occupancy) {
    const bestTime = occupancy < 40 ? '08:00 - 10:00' : occupancy < 70 ? '06:00 - 08:00' : '05:00 - 07:00';
    const waitTime = occupancy < 40 ? '5 dakika' : occupancy < 70 ? '15 dakika' : '30+ dakika';
    
    document.getElementById('bestTime').textContent = bestTime;
    document.getElementById('waitTime').textContent = waitTime;
}

// Yardımcı fonksiyonlar
function getStatusColor(status) {
    switch(status) {
        case 'low': return '#10b981';
        case 'medium': return '#f59e0b';
        case 'high': return '#ef4444';
        default: return '#6b7280';
    }
}

function getStatusText(status) {
    switch(status) {
        case 'low': return 'Uygun';
        case 'medium': return 'Orta Yoğunluk';
        case 'high': return 'Yoğun';
        default: return 'Bilinmiyor';
    }
}

function showLoading() {
    document.getElementById('instructions').style.display = 'none';
    document.getElementById('locationDetails').style.display = 'block';
    document.getElementById('locationName').textContent = 'Konum bilgisi alınıyor...';
    document.getElementById('wikiDescription').innerHTML = '<div class="loading-spinner"></div>';
}

function hideLocationDetails() {
    document.getElementById('locationDetails').style.display = 'none';
    document.getElementById('instructions').style.display = 'block';
}

// Event listener'ları ayarla
function setupEventListeners() {
    // Arama butonu
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') handleSearch();
    });
    
    // Arama temizleme
    document.getElementById('searchInput').addEventListener('input', function(e) {
        const clearBtn = document.getElementById('clearSearch');
        clearBtn.style.display = e.target.value ? 'block' : 'none';
    });
    
    document.getElementById('clearSearch').addEventListener('click', function() {
        document.getElementById('searchInput').value = '';
        this.style.display = 'none';
    });
    
    // Kapat butonu
    document.getElementById('closeDetails').addEventListener('click', function() {
        hideLocationDetails();
        if (currentMarker) {
            map.removeLayer(currentMarker);
        }
        map.setView([37.5, 30.0], 8);
    });
    
    // Mobile menu
    document.getElementById('menuBtn').addEventListener('click', function() {
        const mobileMenu = document.getElementById('mobileMenu');
        const isVisible = mobileMenu.style.display === 'block';
        mobileMenu.style.display = isVisible ? 'none' : 'block';
    });
    
    // Mobile search
    document.getElementById('mobileSearchBtn').addEventListener('click', function() {
        const query = document.getElementById('mobileSearchInput').value;
        document.getElementById('searchInput').value = query;
        handleSearch();
    });
}

// Arama işlemi
function handleSearch() {
    const query = document.getElementById('searchInput').value.trim();
    
    if (!query) {
        alert('Lütfen bir arama terimi girin.');
        return;
    }
    
    // Koordinat araması mı kontrol et (örn: "37.5453, 29.6533")
    const coordPattern = /^(-?\d+\.?\d*),\s*(-?\d+\.?\d*)$/;
    const coordMatch = query.match(coordPattern);
    
    if (coordMatch) {
        const lat = parseFloat(coordMatch[1]);
        const lng = parseFloat(coordMatch[2]);
        
        if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
            map.setView([lat, lng], 12);
            getLocationNameFromCoordinates(lat, lng);
            
            // Marker ekle
            if (currentMarker) map.removeLayer(currentMarker);
            currentMarker = L.marker([lat, lng], {
                icon: L.divIcon({
                    className: 'custom-marker',
                    html: `<div style="
                        width: 35px;
                        height: 35px;
                        background-color: #3b82f6;
                        border: 4px solid white;
                        border-radius: 50%;
                        box-shadow: 0 3px 12px rgba(0,0,0,0.4);
                    "></div>`,
                    iconSize: [35, 35],
                    iconAnchor: [17.5, 17.5]
                })
            }).addTo(map);
        } else {
            alert('Geçersiz koordinat değerleri.');
        }
    } else {
        // İsim araması - Nominatim ile ara
        searchLocationByName(query);
    }
}

// İsim ile konum ara
async function searchLocationByName(query) {
    try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&accept-language=tr&limit=1`;
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.length > 0) {
            const location = data[0];
            const lat = parseFloat(location.lat);
            const lng = parseFloat(location.lon);
            
            map.setView([lat, lng], 12);
            getLocationNameFromCoordinates(lat, lng);
            
            // Marker ekle
            if (currentMarker) map.removeLayer(currentMarker);
            currentMarker = L.marker([lat, lng], {
                icon: L.divIcon({
                    className: 'custom-marker',
                    html: `<div style="
                        width: 35px;
                        height: 35px;
                        background-color: #3b82f6;
                        border: 4px solid white;
                        border-radius: 50%;
                        box-shadow: 0 3px 12px rgba(0,0,0,0.4);
                    "></div>`,
                    iconSize: [35, 35],
                    iconAnchor: [17.5, 17.5]
                })
            }).addTo(map);
        } else {
            alert(`"${query}" bulunamadı. Lütfen farklı bir arama terimi deneyin.`);
        }
    } catch (error) {
        console.error('Arama hatası:', error);
        alert('Arama sırasında bir hata oluştu.');
    }
}

// Popüler lokasyonları yükle
// Popüler lokasyonları yükle
async function loadPopularLocations() {
    const grid = document.getElementById('popularGrid');

    for (const location of touristLocations) {
        const card = document.createElement('div');
        card.className = 'popular-card';
        card.onclick = () => handleLocationSelect(location.lat, location.lng, location.name);

        // Wikipedia görselini al
        const wikiImage = await getWikiImage(location.name);

        card.innerHTML = `
            <div class="popular-card-image">
                ${wikiImage
                    ? `<img src="${wikiImage}" alt="${location.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;">`
                    : '📍'}
            </div>
            <div class="popular-card-content">
                <h4>${location.name}</h4>
                <div class="popular-card-footer">
                    <span class="status-badge" style="background-color: ${getStatusColor(location.status)}">
                        ${getStatusText(location.status)}
                    </span>
                    <span style="color: #6b7280; font-size: 0.9rem;">
                        ${Math.floor(Math.random() * 10) + 18}°C
                    </span>
                </div>
            </div>
        `;

        grid.appendChild(card);
    }
}

// Wikipedia’dan sadece görsel alan yardımcı fonksiyon
// Wikipedia'dan görsel al (fallback destekli)
async function getWikiImage(locationName) {
    try {
        const cleanName = locationName.split(',')[0].trim();
        const wikiTitles = [cleanName, cleanName.replace('Antik Kenti', '').trim()]; // fallback

        for (const title of wikiTitles) {
            const url = `https://tr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`;
            const response = await fetch(url);
            const data = await response.json();

            if (data.thumbnail?.source) return data.thumbnail.source;
            if (data.originalimage?.source) return data.originalimage.source;
        }

        return null; // hiçbirinde görsel yoksa
    } catch (err) {
        console.error('Wikipedia görsel hatası:', err);
        return null;
    }
}


// Lokasyon seçildiğinde
function handleLocationSelect(lat, lng, name) {
    map.setView([lat, lng], 12);
    getLocationNameFromCoordinates(lat, lng);
    
    if (currentMarker) map.removeLayer(currentMarker);
    currentMarker = L.marker([lat, lng], {
        icon: L.divIcon({
            className: 'custom-marker',
            html: `<div style="
                width: 35px;
                height: 35px;
                background-color: #3b82f6;
                border: 4px solid white;
                border-radius: 50%;
                box-shadow: 0 3px 12px rgba(0,0,0,0.4);
            "></div>`,
            iconSize: [35, 35],
            iconAnchor: [17.5, 17.5]
        })
    }).addTo(map);
    
    // Sayfayı yukarı kaydır
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
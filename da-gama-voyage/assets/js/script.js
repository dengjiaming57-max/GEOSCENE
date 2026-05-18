const map = L.map('map', {
    zoomControl: false,
    scrollWheelZoom: false,
    dragging: true,
    touchZoom: false
}).setView(scenes['intro'].center, scenes['intro'].zoom);

// 使用带有古旧航海图风格的底图 (Esri World Physical)
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}', {
	attribution: 'Tiles &copy; Esri &mdash; Source: US National Park Service',
	maxZoom: 8
}).addTo(map);

// 绘制航线
const line = L.polyline(voyagePath, {
    color: '#b22222',
    weight: 3,
    opacity: 0.7,
    className: 'voyage-line'
}).addTo(map);

const markers = {};
Object.keys(scenes).forEach(key => {
    if (key !== 'intro' && key !== 'end') {
        markers[key] = L.circleMarker(scenes[key].center, {
            radius: 8,
            fillColor: "#1a4d6e",
            color: "#fff",
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(map).bindTooltip(key.replace('-', ' ').toUpperCase());
    }
});

const steps = document.querySelectorAll('.step');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            const scene = scenes[id];
            
            steps.forEach(s => s.classList.remove('active'));
            entry.target.classList.add('active');

            map.flyTo(scene.center, scene.zoom, {
                duration: 2.5,
                easeLinearity: 0.2
            });

            Object.values(markers).forEach(m => m.setStyle({ fillColor: "#1a4d6e", radius: 8 }));
            if (markers[id]) {
                markers[id].setStyle({ fillColor: "#b22222", radius: 12 });
                markers[id].openTooltip();
            }
        }
    });
}, { threshold: 0.6 });

steps.forEach(step => observer.observe(step));

window.onscroll = function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("progressBar").style.width = scrolled + "%";
};

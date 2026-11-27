
// 1. Monitoring locations
const locations = [
    { name: "Rawalpindi City", lat: 33.5915, lon: 73.0537 },
    { name: "Taxila", lat: 33.7475, lon: 72.8073 },
    { name: "Gujar Khan", lat: 33.2543, lon: 73.3066 }
];

const $ = id => document.getElementById(id);

// 2. Open-Meteo API
const API = "https://api.open-meteo.com/v1/forecast" +
    "?latitude=" + locations.map(l => l.lat).join(",") +
    "&longitude=" + locations.map(l => l.lon).join(",") +
    "&current=temperature_2m,relative_humidity_2m,wind_speed_10m" +
    "&temperature_unit=celsius&wind_speed_unit=kmh" +
    "&timezone=Asia%2FKarachi";

$("apiLink").href = API;

// 3. Temperature classification
function getColor(t) {
    if (!Number.isFinite(t)) return "#94a3b8";
    if (t < 10) return "#2563eb";
    if (t < 20) return "#0d9488";
    if (t < 25) return "#65a30d";
    if (t < 35) return "#d97706";
    return "#dc2626";
}

// 4. Basemaps
const osm = new ol.layer.Tile({
    source: new ol.source.OSM()
});

const satellite = new ol.layer.Tile({
    visible: false,
    source: new ol.source.XYZ({
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        maxZoom: 19,
        attributions: 'Imagery © <a href="https://www.esri.com/">Esri</a> and contributors'
    })
});

// 5. Create geographical point features
const source = new ol.source.Vector({
    features: locations.map(location => new ol.Feature({
        geometry: new ol.geom.Point(
            ol.proj.fromLonLat([location.lon, location.lat])
        ),
        location
    }))
});

// 6. Weather marker layer
const weatherLayer = new ol.layer.Vector({
    source,
    style: feature => {
        const t = feature.get("location").temperature;

        return new ol.style.Style({
            image: new ol.style.Circle({
                radius: 19,
                fill: new ol.style.Fill({ color: getColor(t) }),
                stroke: new ol.style.Stroke({ color: "white", width: 2 })
            }),
            text: new ol.style.Text({
                text: Number.isFinite(t) ? t.toFixed(1) + "°" : "—",
                font: "bold 12px Arial",
                fill: new ol.style.Fill({ color: "white" })
            })
        });
    }
});

// 7. Location label layer
const labelLayer = new ol.layer.Vector({
    source,
    style: feature => new ol.style.Style({
        text: new ol.style.Text({
            text: feature.get("location").name,
            offsetY: weatherLayer.getVisible() ? 32 : 0,
            font: "bold 12px Arial",
            fill: new ol.style.Fill({ color: "#102c3a" }),
            stroke: new ol.style.Stroke({ color: "white", width: 4 })
        })
    })
});

// 8. Initialize OpenLayers map
const map = new ol.Map({
    target: "map",
    layers: [osm, satellite, weatherLayer, labelLayer],
    view: new ol.View({
        center: ol.proj.fromLonLat([73.05, 33.5]),
        zoom: 10,
        enableRotation: false
    })
});

map.addControl(new ol.control.ScaleLine());

// 9. Basemap and layer controls
document.querySelectorAll('input[name="basemap"]').forEach(input => {
    input.onchange = () => {
        osm.setVisible(input.value === "osm");
        satellite.setVisible(input.value === "satellite");
    };
});

$("markers").onchange = () => {
    weatherLayer.setVisible($("markers").checked);
    labelLayer.changed();
    if (!$("markers").checked) closePopup();
};

$("labels").onchange = () =>
    labelLayer.setVisible($("labels").checked);


// 10. Interactive popup
const overlay = new ol.Overlay({
    element: $("popup"),
    positioning: "bottom-center",
    offset: [0, -30],
    autoPan: false
});

map.addOverlay(overlay);

let selected = null;

function renderPopup(l) {
    const t = l.temperature;

    const condition = !Number.isFinite(t) ? "No data" :
        t < 10 ? "Cold" :
        t < 20 ? "Cool" :
        t < 25 ? "Moderate" :
        t < 35 ? "Warm" : "Hot";

    $("popupContent").innerHTML = `
        <span class="popup-caption">WEATHER MONITORING</span>
        <h2>${l.name}</h2>
        <p>Rawalpindi District, Punjab</p>

        <div class="temperature-box" style="color:${getColor(t)}">
            <span>Current temperature</span>
            <strong>${t ?? "—"}°C</strong>
            <small>${condition}</small>
        </div>

        <div class="weather-grid">
            <div class="weather-box">
                <span>Relative humidity</span>
                <strong>${l.humidity ?? "—"}%</strong>
            </div>

            <div class="weather-box">
                <span>Wind speed</span>
                <strong>${l.wind ?? "—"} km/h</strong>
            </div>
        </div>

        <div class="coordinate-box">
            <div><span>Latitude</span><b>${l.lat}° N</b></div>
            <div><span>Longitude</span><b>${l.lon}° E</b></div>
        </div>

        <div class="popup-source">Source: Open-Meteo</div>
    `;
}

function showPopup(l, zoomIn = false) {
    const view = map.getView();
    const coordinate = ol.proj.fromLonLat([l.lon, l.lat]);

    view.cancelAnimations();
    overlay.setPosition(undefined);

    map.updateSize();

    if (zoomIn) view.setZoom(11);

    const size = map.getSize();

    view.centerOn(coordinate, size, [
        size[0] / 2,
        size[1] * 0.78
    ]);

    selected = l;
    renderPopup(l);

    $("popupContent").style.maxHeight =
        Math.max(80, size[1] * 0.78 - 60) + "px";

    $("popup").hidden = false;

    map.renderSync();
    overlay.setPosition(coordinate);
}

function closePopup() {
    selected = null;
    $("popup").hidden = true;
    overlay.setPosition(undefined);
}

$("close").onclick = closePopup;

map.on("singleclick", event => {
    const feature = map.forEachFeatureAtPixel(
        event.pixel, f => f,
        { layerFilter: layer => layer === weatherLayer }
    );

    if (feature) showPopup(feature.get("location"));
    else closePopup();
});

// 11. Display weather cards
function renderCards() {
    $("locations").innerHTML = locations.map((l, i) => `
        <button class="location" data-index="${i}"
            style="--color:${getColor(l.temperature)}">
            <strong>${l.name}</strong>
            <b>${l.temperature ?? "—"}°C</b>
            <small>Humidity: ${l.humidity ?? "—"}% |
                Wind: ${l.wind ?? "—"} km/h</small>
        </button>
    `).join("");

    document.querySelectorAll(".location").forEach(card => {
        card.onclick = () => {
            const l = locations[Number(card.dataset.index)];
            $("markers").checked = true;
            weatherLayer.setVisible(true);
            labelLayer.changed();
            toggleSidebar(false);
            showPopup(l, true);
        };
    });
}

// 12. Fetch current weather
async function fetchWeather() {
    if ($("refresh").disabled) return;

    $("refresh").disabled = true;
    $("status").textContent = "Fetching weather...";
    $("status").className = "";

    try {
        const response = await fetch(API, {
            cache: "no-store",
            signal: AbortSignal.timeout(15000)
        });

        if (!response.ok) throw new Error("API request failed");

        const data = await response.json();
        if (!Array.isArray(data) || data.length !== locations.length)
            throw new Error("Invalid API response");

        locations.forEach((l, i) => {
            const w = data[i].current;
            l.temperature = w?.temperature_2m ?? null;
            l.humidity = w?.relative_humidity_2m ?? null;
            l.wind = w?.wind_speed_10m ?? null;
        });

        const count = locations.filter(l =>
            [l.temperature, l.humidity, l.wind].every(Number.isFinite)
        ).length;

        $("status").textContent = count === 3
            ? "● API Connected" : `Weather available: ${count}/3`;

        $("status").className = count === 3 ? "connected" : "error";

        $("updated").textContent = "Last fetched: " +
            new Date().toLocaleTimeString("en-PK", {
                timeZone: "Asia/Karachi"
            }) + " PKT";

    } catch (error) {
        $("status").textContent = "● API Unavailable";
        $("status").className = "error";
        locations.forEach(l => {
            l.temperature = l.humidity = l.wind = null;
        });
        $("updated").textContent = "Weather request failed";
        console.error(error);
    } finally {
        renderCards();
        weatherLayer.changed();
        if (selected) renderPopup(selected);
        $("refresh").disabled = false;
    }
}

// 13. Reset map view
function resetView() {
    closePopup();
    map.updateSize();

    const mobile = map.getSize()[0] < 600;

    map.getView().fit(source.getExtent(), {
        padding: mobile ? [45, 35, 75, 35] : [55, 200, 65, 45],
        maxZoom: 12
    });
}

$("reset").onclick = resetView;

// 14. Responsive mobile sidebar
function toggleSidebar(open) {
    $("sidebar").classList.toggle("open", open);
    $("menu").setAttribute("aria-expanded", String(open));
}

$("menu").onclick = () =>
    toggleSidebar(!$("sidebar").classList.contains("open"));

if (window.innerWidth <= 760) $("legend").open = false;

// 15. Start application
$("refresh").onclick = fetchWeather;

renderCards();
requestAnimationFrame(resetView);
fetchWeather();

setInterval(fetchWeather, 300000);

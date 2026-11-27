
# Rawalpindi Environmental Monitor

An interactive Environmental Monitoring Web GIS that visualizes
current meteorological conditions across Rawalpindi District,
Pakistan, using OpenLayers and the Open-Meteo API.

The application integrates geographical locations with current
weather information through an interactive map, temperature-based
symbology and a clean desktop dashboard.

## Project Overview

The project demonstrates the integration of external meteorological
APIs with Web GIS technologies for environmental monitoring and
spatial visualization.

The application operates entirely on the frontend without requiring
a database, backend server or weather API key.

## Application Preview

![Application Preview](screenshots/dashboard.png)

## Key Features

- Current weather data through the Open-Meteo API.
- Interactive web mapping using OpenLayers.
- Temperature-based colour-coded markers.
- Interactive weather popups displaying:
  - Temperature
  - Relative humidity
  - Wind speed
  - Geographical coordinates
- Interactive monitoring location cards.
- OpenStreetMap and Esri satellite basemaps.
- Independent weather marker and location label controls.
- Dedicated temperature legend.
- Zoom controls, scale bar and reset map view.
- Manual and automatic weather refresh every five minutes.
- API connection status and last fetched timestamp.
- Single-screen desktop dashboard.

## Study Area

Rawalpindi District, Punjab, Pakistan.

| Monitoring Location | Latitude | Longitude |
|---|---:|---:|
| Rawalpindi City | 33.5915 | 73.0537 |
| Taxila | 33.7475 | 72.8073 |
| Gujar Khan | 33.2543 | 73.3066 |

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | User interface design |
| JavaScript | API integration and application logic |
| OpenLayers | Interactive web mapping |
| Open-Meteo API | Meteorological data retrieval |
| OpenStreetMap | Street basemap |
| Esri World Imagery | Satellite basemap |

## Temperature Classification

| Temperature | Classification | Marker Colour |
|---|---|---|
| Below 10°C | Cold | Blue |
| 10°C to below 20°C | Cool | Teal |
| 20°C to below 25°C | Moderate | Green |
| 25°C to below 35°C | Warm | Orange |
| 35°C and above | Hot | Red |
| Unavailable | No data | Grey |

These temperature classes are custom visualization thresholds.

## API Integration

The application retrieves the following meteorological variables:

- `temperature_2m` — Air temperature at 2 metres (°C).
- `relative_humidity_2m` — Relative humidity (%).
- `wind_speed_10m` — Wind speed at 10 metres (km/h).

API endpoint:

https://api.open-meteo.com/v1/forecast

The application uses a single API request to retrieve weather
information for all three monitoring locations in JSON format.

Weather values are model-based estimates rather than direct
measurements from physical weather stations.

## Coordinate Reference Systems

- Input coordinates: WGS 84 (EPSG:4326)
- Map projection: Web Mercator (EPSG:3857)

## Project Structure

```text
rawalpindi-environmental-monitor/
├── index.html
├── style.css
├── app.js
├── screenshots/
│   ├── dashboard.png
│   ├── satellite.png
│   └── popup.png
└── README.md
```

## Getting Started

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension.
4. Explore the interactive map and weather information.

An active internet connection is required to retrieve weather
data, mapping libraries and basemap tiles.

No additional packages or backend configuration are required.

## Application Screenshots

### Satellite Basemap

![Satellite Basemap](screenshots/satellite.png)

### Interactive Weather Popup

![Weather Popup](screenshots/popup.png)

## Data Sources and References

- [Open-Meteo](https://open-meteo.com/)
- [OpenLayers](https://openlayers.org/)
- [OpenStreetMap](https://www.openstreetmap.org/)
- [Esri World Imagery](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer)

## Academic Information

- **Course:** Web GIS Applications (MET418)
- **Degree:** BS Remote Sensing and GIS
- **Institution:** COMSATS University Islamabad

## Developer

**Murtaza Bin Abbas**

Remote Sensing | GIS | Web GIS Development

- [GitHub](https://github.com/murtazaabbas788)
- [Portfolio](https://sheikhmurtaza-portfolio.vercel.app)
- [LinkedIn](https://www.linkedin.com/in/murtaza-abbas-238436225)

---

Developed to demonstrate the practical integration of geospatial
technologies and meteorological APIs for environmental monitoring.

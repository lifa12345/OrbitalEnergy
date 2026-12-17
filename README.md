# Orbital Energy: NASA POWER Explorer

An original single-page web-development project for working with real NASA resources.

## Project goal
Explore location-based historical solar radiation, temperature, and wind speed. Useful as a learning prototype for renewable-energy site screening, instrumentation, and data monitoring.

## NASA resource
- NASA POWER overview: https://power.larc.nasa.gov/
- Official daily API: https://power.larc.nasa.gov/docs/services/api/temporal/daily/
- Example: https://power.larc.nasa.gov/docs/tutorials/service-data-request/api/
- API: https://power.larc.nasa.gov/api/temporal/daily/point
- NASA POWER data license: CC BY 4.0: https://creativecommons.org/licenses/by/4.0/

## Run
1. Extract this ZIP.
2. Open `index.html` in a modern browser with internet access.
3. Set a city or your own latitude/longitude and historical period.
4. Click **Fetch NASA data** and choose the plotted metric.
5. Export the retrieved daily data as CSV if desired.

If your browser restricts local-file network requests, serve the extracted folder via a local server (e.g. VS Code Live Server or `python -m http.server 8000`) and visit http://localhost:8000/.

## Tech stack
HTML, CSS, vanilla JavaScript, Canvas 2D API, Fetch API. No build step, package install, API key or external JavaScript libraries.

## Measures
- `ALLSKY_SFC_SW_DWN`: all-sky surface downward shortwave irradiance, daily energy, kWh/m²/day
- `T2M`: temperature at 2 m, °C
- `WS10M`: wind speed at 10 m, m/s

## Limitations
- Historical NASA gridded values are not ground-station measurements, real-time weather, or bankable design estimates.
- Requires a public internet connection and a working NASA POWER service.
- Missing values (such as -999) are ignored in the computed averages and plot.
- The UI limits periods to approximately one year per request to keep charts readable.

## Suggested next steps
- Add chart tooltips and monthly aggregations.
- Compare two locations and compute potential solar yield under explicitly stated PV assumptions.
- Build a version using React components and unit tests.

Scientific data attribution: NASA POWER. This project is independently created and is not affiliated with or endorsed by NASA.

const city={"tunis":[36.8065,10.1815],"madrid":[40.4168,-3.7038],"phoenix":[33.4484,-112.074]};

async function fetchData() {
  const url = "https://power.larc.nasa.gov/docs/services/api/temporal/daily/";
  try {
    const reponse = await fetch(url);
    if (!reponse.ok) {
      throw new Error(`Statut de réponse : ${reponse.status}`);
    }

    const resultat = await reponse.json();
    console.log(resultat);
  } catch (erreur) {
    console.error(erreur.message);
  }
}

async function fetchEnergyData(latitude, longitude, start, end) {
  const url = new URL("https://power.larc.nasa.gov/api/temporal/daily/point");
  url.search = new URLSearchParams({
    parameters: "ALLSKY_SFC_SW_DWN",
    community: "RE",
    latitude: String(latitude),
    longitude: String(longitude),
    start, // YYYYMMDD
    end,   // YYYYMMDD
    format: "JSON",
    "time-standard": "UTC"
  });

  const response = await fetch(url);
  if (!response.ok) throw new Error(`NASA POWER request failed: HTTP ${response.status}`);

  const json = await response.json();
  const solar = json.properties?.parameter?.ALLSKY_SFC_SW_DWN;
  if (!solar) throw new Error("Solar energy data was not returned.");

  return Object.entries(solar).map(([date, value]) => ({
    date,
    solarEnergyKWhM2PerDay: value
  }));
}

fetchEnergyData(36.8065, 10.1815, "20240101", "20240331")
  .then(rows => console.table(rows))
  .catch(console.error);
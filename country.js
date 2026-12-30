const params = new URLSearchParams(window.location.search);
const cca2 = params.get("cca2");
let countries = [];

const renderCountry = () => {
  const [country] = handleCountrySearch(cca2);
  if (!country) return;

  const countryName = document.getElementById("country_name");
  const capitalName = document.getElementById("capital_name");
  const regionKicker = document.getElementById("region_kicker");
  const regionDetails = document.getElementById("region_details");
  const languages = document.getElementById("languages");
  const currency = document.getElementById("currency");
  const neighbours = document.getElementById("neighbours");
  const flagImg = document.getElementById("country_flag");

  document.title = country.name.common;
  countryName.innerText = country.name.common;
  capitalName.innerText = country.capital?.join(", ") || "N/A";
  regionKicker.innerText = country.region || "Country";
  flagImg.src = `https://flagcdn.com/w320/${cca2.toLowerCase()}.png`
  flagImg.alt = `${country.name.common} flag`;

  // Region details
  regionDetails.innerHTML = `
    <p>${country.region || "N/A"}${country.subregion ? ` <span class="text-neutral-500">/</span> ${country.subregion}` : ""}</p>
  `;

  // Languages (clean inline list)
  const langValues = country.languages ? Object.values(country.languages) : [];
  languages.innerText = langValues.length ? langValues.join(", ") : "N/A";

  // Currency
  const currencyEntries = country.currencies ? Object.entries(country.currencies) : [];
  if (currencyEntries.length) {
    currency.innerHTML = currencyEntries
      .map(
        ([code, { name, symbol }]) => `
          <div class="flex items-baseline gap-2">
            <span>${name}</span>
            <span class="font-mono text-sm text-neutral-500">${code}${symbol ? ` (${symbol})` : ""}</span>
          </div>
        `
      )
      .join("");
  } else {
    currency.innerText = "N/A";
  }

  // Neighbours (plain underlined links)
  neighbours.innerHTML = "";
  if (country.borders?.length) {
    neighbours.innerHTML = `<div class="flex flex-wrap gap-x-5 gap-y-2">` +
      country.borders
        .map((cca3) => {
          const [borderCountry] = handleCountrySearch(cca3, true);
          if (!borderCountry) return "";
          return `
            <a
              href="?cca2=${borderCountry.cca2}"
              class="border-b border-white/20 pb-0.5 text-neutral-200 transition-colors hover:border-white hover:text-white"
            >
              ${borderCountry.name.common}
            </a>
          `;
        })
        .join("") +
      `</div>`;
  } else {
    neighbours.innerHTML = `<span class="text-neutral-500">None (island or isolated)</span>`;
  }
};

const handleCountrySearch = (country_code, cca3 = false) => {
  if (!country_code) return [];
  const key = cca3 ? "cca3" : "cca2";
  return countries.filter(
    (country) => country[key].toLowerCase() === country_code.toLowerCase().trim()
  );
};

const fetchCountries = async () => {
  try {
    const response = await fetch(
      "https://cdn.jsdelivr.net/npm/world-countries@5.1.0/countries.json"
    );
    if (!response.ok) return console.log("error occurred while fetching data");

    countries = await response.json();
    renderCountry();
  } catch (error) {
    console.error(error);
  }
};

fetchCountries();

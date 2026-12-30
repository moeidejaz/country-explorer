const params = new URLSearchParams(window.location.search)
const cca2 = params.get("cca2");
let countries = [];

const handleCountrySearch = () => {
  const filteredData = countries.filter((country) =>
    country.cca2
      .toLowerCase() == cca2.toLowerCase().trim()
  );

  console.log(filteredData);
};

const fetchCountries = async () => {
  try {
    const response = await fetch(
      "https://cdn.jsdelivr.net/npm/world-countries@5.1.0/countries.json",
    );

    if (!response.ok) {
      return console.log("error occured while fetching data");
    }

    const data = await response.json();
    countries = data;
    handleCountrySearch();
  } catch (error) {
    console.error(error);
  }
};

fetchCountries();
console.log(cca2)
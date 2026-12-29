const countriesContainer = document.getElementById("countries-container");


let countries = [];


const fetchCountries = async () => {
    try {
        const response = await fetch("https://cdn.jsdelivr.net/npm/world-countries@5.1.0/countries.json")

        if (!response.ok) {
            return console.log("error occured while fetching data")
        }

        const data = await response.json();
        countries = data;
    } catch (error) {
        console.error(error)
    }
}

fetchCountries();

const countriesContainer = document.getElementById("content");
const searchInput = document.getElementById("search_input");
const searchButton = document.getElementById("search_button");

searchButton.addEventListener("click", ()=> console.log(searchInput.value))

// let countries = [];
let isLoading = true;
let countries = [];

const displayCountries = async () => {
  // loading state
  renderStates("Loading countries...");

  try {
    const data = await fetchCountries();
    countries = data;

    // remove loading state
    const loadingTag = document.getElementById("loading");
    loadingTag?.remove();
    countriesContainer.classList = "flex flex-wrap justify-center gap-4";

    countries.forEach((country) => {
      countriesContainer.innerHTML += `
              <a href="/" target="_blank">
                <div class="bg-gray-300 w-fit h-fit p-4 rounded-md">
                  <img
                    src=${`https://flagcdn.com/w320/${country.cca2.toLowerCase()}.png`}
                    width="200"
                    height="150"
                    alt="${country.name.common} flag"
                    class="w-[200px] h-[133px] rounded-md mb-4"
                    loading="lazy"
                  />
                  <h1 class="text-md font-bold max-w-[200px] truncate" >${country.name.common}</h1>
                  <div>
                    <div class="max-w-[200px] truncate flex">
                        <p class="text-sm font-bold">Capital:</p>
                        <p class="text-sm"> ${country.capital}</p>
                   </div>
                     <div class="max-w-[200px] truncate flex">
                        <p class="text-sm font-bold">Region:</p>
                        <p class="text-sm"> ${country.region}</p>
                   </div>
                  </div>
                </div>
              </a>
            `;
    });
  } catch (error) {
    renderStates("Error loading countries...");
    console.log(error);
  }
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
    isLoading = false;
    return data;
  } catch (error) {
    console.error(error);
  }
};

const renderStates = (message) => {
  countriesContainer.classList =
    "min-h-screen w-full flex items-center justify-center -my-28";
  countriesContainer.innerHTML = `<h1 class="text-xl font-semibold text-white" id="loading">${message}</h1>`;
};

displayCountries();

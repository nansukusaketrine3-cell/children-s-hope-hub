const africaResults = document.querySelector("#africa-results");
const africaStatus = document.querySelector("#africa-status");

const AFRICA_API =
  "https://api.worldbank.org/v2/country?format=json&per_page=400";

const africanCountryCodes = [
  "DZ", "AO", "BJ", "BW", "BF", "BI", "CV", "CM",
  "CF", "TD", "KM", "CG", "CD", "CI", "DJ", "EG",
  "GQ", "ER", "SZ", "ET", "GA", "GM", "GH", "GN",
  "GW", "KE", "LS", "LR", "LY", "MG", "MW", "ML",
  "MR", "MU", "MA", "MZ", "NA", "NE", "NG", "RW",
  "ST", "SN", "SC", "SL", "SO", "ZA", "SS", "SD",
  "TZ", "TG", "TN", "UG", "ZM", "ZW"
];

async function loadAfricanCountries() {
  try {
    africaStatus.textContent = "Loading African countries...";

    const response = await fetch(AFRICA_API);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data[1]) {
      throw new Error("No country data was returned.");
    }

    const countries = data[1]
      .filter(country =>
        africanCountryCodes.includes(country.iso2Code)
      )
      .sort((a, b) => a.name.localeCompare(b.name));

    displayAfricanCountries(countries.slice(0, 12));

  } catch (error) {
    console.error("Africa API error:", error);

    africaStatus.textContent =
      "Unable to load country information. Please try again.";
  }
}

function displayAfricanCountries(countries) {
  africaResults.replaceChildren();

  countries.forEach(country => {
    const card = document.createElement("article");
    card.classList.add("africa-card");

    const flag = document.createElement("img");
    flag.src =
      `https://flagcdn.com/w320/${country.iso2Code.toLowerCase()}.png`;
    flag.alt = `Flag of ${country.name}`;
    flag.loading = "lazy";

    const name = document.createElement("h3");
    name.textContent = country.name;

    const capital = document.createElement("p");
    capital.textContent =
      `Capital: ${country.capitalCity || "Not available"}`;

    const income = document.createElement("p");
    income.textContent =
      `Income level: ${country.incomeLevel.value}`;

    card.append(flag, name, capital, income);
    africaResults.append(card);
  });

  africaStatus.textContent =
    `Showing ${countries.length} African countries.`;
}

if (africaResults && africaStatus) {
  loadAfricanCountries();
}

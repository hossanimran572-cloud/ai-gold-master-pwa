
const API_URL = localStorage.getItem("API_URL") || "";

const $ = id => document.getElementById(id);

async function loadDashboard() {
  if (!API_URL) {
    if ($("connectionStatus")) {
      $("connectionStatus").textContent = "API Not Connected";
    }
    return;
  }

  try {
    const response = await fetch(API_URL.replace(/\/$/, "") + "/api/quotes");

    if (!response.ok) throw new Error("API error");

    const data = await response.json();

    if (data.quotes) {
      Object.entries(data.quotes).forEach(([symbol, item]) => {
        const element = $(symbol.replace("/", "").replace(":", ""));

        if (element && item.price != null) {
          element.textContent = Number(item.price).toFixed(2);
        }
      });
    }

    if ($("connectionStatus")) {
      $("connectionStatus").textContent = "Connected";
    }
  } catch (error) {
    if ($("connectionStatus")) {
      $("connectionStatus").textContent = "Connection Error";
    }
    console.error(error);
  }
}

function saveAPI() {
  const input = $("apiUrl");
  if (!input || !input.value.trim()) {
    alert("Enter your Cloudflare Worker URL");
    return;
  }

  localStorage.setItem("API_URL", input.value.trim());
  alert("API URL saved");
  loadDashboard();
}

document.addEventListener("DOMContentLoaded", () => {
  if ($("apiUrl")) {
    $("apiUrl").value = API_URL;
  }

  loadDashboard();
  setInterval(loadDashboard, 60000);
});

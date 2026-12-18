const CHANNEL_HANDLE = "@amir09i";
const API_BASE = "https://www.googleapis.com/youtube/v3/channels";
const countEl = document.getElementById("count");
const statusEl = document.getElementById("status");
const progressEl = document.getElementById("progress");
const percentEl = document.getElementById("percent");
const remainingEl = document.getElementById("remaining");
const dialog = document.getElementById("settings");
const apiInput = document.getElementById("apiKey");
const targetInput = document.getElementById("target");
const messageEl = document.getElementById("settingsMessage");

let apiKey = localStorage.getItem("amir_youtube_api_key") || "";
let goal = Number(localStorage.getItem("amir_sub_goal") || 1000);
apiInput.value = apiKey;
targetInput.value = goal;

function paint(count) {
  const value = Number(count);
  countEl.textContent = value.toLocaleString("en-US");
  const pct = Math.min(100, value / goal * 100);
  progressEl.style.width = pct + "%";
  percentEl.textContent = pct.toFixed(1) + "%";
  remainingEl.textContent = Math.max(0, goal - value).toLocaleString("en-US") + " TO GO";
}

async function refreshCount() {
  if (!apiKey) {
    statusEl.textContent = "ADD YOUR API KEY IN SETTINGS";
    return;
  }
  statusEl.textContent = "UPDATING CHANNEL DATA...";
  try {
    const url = new URL(API_BASE);
    url.searchParams.set("part", "statistics");
    url.searchParams.set("forHandle", CHANNEL_HANDLE);
    url.searchParams.set("key", apiKey);
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || "API request failed");
    if (!data.items?.length) throw new Error("Channel not found. Check API access and handle.");
    const stats = data.items[0].statistics;
    if (stats.hiddenSubscriberCount) throw new Error("Subscriber count is hidden.");
    paint(stats.subscriberCount);
    statusEl.textContent = "PUBLIC CHANNEL COUNT • AUTO-REFRESH EVERY 60 SEC";
  } catch (error) {
    statusEl.textContent = "CONNECTION ERROR • CHECK SETTINGS";
    messageEl.textContent = error.message;
  }
}

document.getElementById("settingsBtn").addEventListener("click", () => dialog.showModal());
document.getElementById("refreshBtn").addEventListener("click", refreshCount);
document.getElementById("settingsForm").addEventListener("submit", (event) => {
  event.preventDefault();
  apiKey = apiInput.value.trim();
  goal = Math.max(1, Number(targetInput.value) || 1000);
  localStorage.setItem("amir_youtube_api_key", apiKey);
  localStorage.setItem("amir_sub_goal", String(goal));
  messageEl.textContent = "Saved in this browser.";
  dialog.close();
  refreshCount();
});

refreshCount();
setInterval(refreshCount, 60000);

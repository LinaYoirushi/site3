const arr = ["晴れ — 暖かい日です。", "曇り — 傘は不要です。", "雨 — 傘を忘れずに。", "強風 — 注意してください。", "雪 — 暖かくして出かけて。"];
const el = document.getElementById("weather");
const btn = document.getElementById("refresh");
function show(){ el.textContent = arr[Math.floor(Math.random()*arr.length)]; }
btn.addEventListener("click", show);
show();

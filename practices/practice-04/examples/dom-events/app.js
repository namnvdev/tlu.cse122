const input = document.querySelector("#value");
const output = document.querySelector("#output");
document.querySelector("#run").addEventListener("click", () => {
  const value = input.value.trim();
  output.textContent = value ? `Kết quả: ${value} · đã xử lý bằng JavaScript.` : "Hãy nhập một giá trị.";
});
document.querySelector("#reset").addEventListener("click", () => { input.value = "Web"; output.textContent = "Sẵn sàng."; });

function readNumber(id) {
  const value = Number(document.querySelector(`#${id}`).value);
  return Number.isFinite(value) ? value : NaN;
}

document.querySelector("#calculate").addEventListener("click", () => {
  const a = readNumber("a");
  const b = readNumber("b");
  const operator = document.querySelector("#op").value;
  const result = document.querySelector("#calcResult");
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    result.textContent = "Vui lòng nhập số hợp lệ.";
    return;
  }
  if ((operator === "/" || operator === "%") && b === 0) {
    result.textContent = "Không thể chia cho 0.";
    return;
  }
  const operations = {
    "+": (x, y) => x + y,
    "-": (x, y) => x - y,
    "*": (x, y) => x * y,
    "/": (x, y) => x / y,
    "%": (x, y) => x % y
  };
  result.textContent = `Kết quả: ${operations[operator](a, b)}`;
});

document.querySelector("#average").addEventListener("click", () => {
  const scores = ["score1", "score2", "score3"].map(readNumber);
  const valid = scores.every(score => Number.isFinite(score) && score >= 0 && score <= 10);
  document.querySelector("#averageResult").textContent = valid
    ? `Điểm trung bình: ${(scores.reduce((sum, score) => sum + score, 0) / scores.length).toFixed(2)}`
    : "Mỗi điểm phải nằm trong khoảng 0–10.";
});

document.querySelector("#order").addEventListener("click", () => {
  const price = readNumber("price");
  const qty = readNumber("qty");
  const discount = readNumber("discount");
  const output = document.querySelector("#orderResult");
  if (price < 0 || qty < 1 || discount < 0 || discount > 100) {
    output.textContent = "Kiểm tra đơn giá, số lượng và mức giảm 0–100%.";
    return;
  }
  const subtotal = price * qty;
  output.textContent = `Tạm tính ${subtotal.toLocaleString("vi-VN")} đ · Sau giảm ${ (subtotal * (1 - discount / 100)).toLocaleString("vi-VN")} đ`;
});

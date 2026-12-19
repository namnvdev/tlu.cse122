let products = [
  { name: "Bàn phím cơ", price: 890000 },
  { name: "Chuột không dây", price: 350000 },
  { name: "Tai nghe", price: 590000 },
];
const container = document.querySelector("#products");
function render() {
  const query = document.querySelector("#search").value.toLowerCase(),
    direction = document.querySelector("#sort").value;
  const visible = products
    .filter((p) => p.name.toLowerCase().includes(query))
    .sort((a, b) => (a.price - b.price) * (direction === "asc" ? 1 : -1));
  container.replaceChildren();
  visible.forEach((product) => {
    const col = document.createElement("div");
    col.className = "col-md-4";
    const card = document.createElement("article");
    card.className = "card card-body h-100";
    const title = document.createElement("h2");
    title.className = "h6";
    title.textContent = product.name;
    const price = document.createElement("p");
    price.textContent = `${product.price.toLocaleString("vi-VN")} đ`;
    const remove = document.createElement("button");
    remove.className = "btn btn-sm btn-outline-danger";
    remove.textContent = "Xóa";
    remove.addEventListener("click", () => {
      products = products.filter((p) => p !== product);
      render();
    });
    card.append(title, price, remove);
    col.append(card);
    container.append(col);
  });
}
document.querySelector("#search").addEventListener("input", render);
document.querySelector("#sort").addEventListener("change", render);
document.querySelector("#addProduct").addEventListener("click", () => {
  const name = document.querySelector("#newName").value.trim();
  if (name) {
    products.push({ name, price: 0 });
    document.querySelector("#newName").value = "";
    render();
  }
});
render();

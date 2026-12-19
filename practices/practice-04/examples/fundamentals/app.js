const product = { 
  name: "Chuột", 
  price: 250000, 
  quantity: Number(document.querySelector("#quantity").value) 
};

function calculateTotal(item) { return item.price * item.quantity; }


document.querySelector("#run").addEventListener("click",  
  () => {


  product.quantity = Number(document.querySelector("#quantity").value);
  product.price = Number(document.querySelector("#unit-price").value);
  const total = calculateTotal(product);

  const shipping = total >= 500000 ? "Miễn phí giao hàng" : "Phí giao hàng 30000đ";
  document.querySelector("#output").textContent = 
  `${product.name}: ${total.toLocaleString("vi-VN")} đ · ${shipping}`;


});



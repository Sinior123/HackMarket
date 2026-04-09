function loadProducts(list=null){
  const products=list||JSON.parse(localStorage.getItem("products"))||[];
  const container=document.getElementById("productList");
  container.innerHTML="";
  products.forEach((p,i)=>{
    container.innerHTML+=`<div class="product-card">
      <img src="${p.image}"><h3>${p.title}</h3><p>${p.price}</p>
      <button onclick="viewProduct(${i})">View</button>
    </div>`;
  });
}

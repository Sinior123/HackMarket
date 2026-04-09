function searchProduct(){
  const text=document.getElementById("search").value.toLowerCase();
  const products=JSON.parse(localStorage.getItem("products"))||[];
  const filtered=products.filter(p=>p.title.toLowerCase().includes(text));
  loadProducts(filtered);
}

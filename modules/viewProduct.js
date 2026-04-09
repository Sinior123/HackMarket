function viewProduct(index){
  const products=JSON.parse(localStorage.getItem("products"));
  const p=products[index];
  document.querySelector(".products").style.display="none";
  document.getElementById("detailPage").style.display="block";
  document.getElementById("dimg").src=p.image;
  document.getElementById("dtitle").innerText=p.title;
  document.getElementById("dprice").innerText=p.price;
}
function backHome(){
  document.querySelector(".products").style.display="block";
  document.getElementById("detailPage").style.display="none";
}

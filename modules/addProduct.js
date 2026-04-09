function openForm(){popup.style.display="flex";}
function closeForm(){popup.style.display="none";}
function addProduct(){
  const title=document.getElementById("title").value;
  const price=document.getElementById("price").value;
  const file=document.getElementById("image").files[0];
  if(!file) return alert("Select image");
  const reader=new FileReader();
  reader.onload=function(){
    const image=reader.result;
    const products=JSON.parse(localStorage.getItem("products"))||[];
    products.push({title,price,image});
    localStorage.setItem("products",JSON.stringify(products));
    loadProducts();
    closeForm();
  };
  reader.readAsDataURL(file);
}

let products = [];
let orders = [];

function addProduct(){
  const g=document.getElementById("gameName").value.trim();
  const n=document.getElementById("productName").value.trim();
  const p=parseInt(document.getElementById("productPrice").value);
  const c=document.getElementById("productCodes").value.split(",");
  if(!g || !n || !p || c.length===0){alert("All fields required"); return;}
  products.push({game:g,name:n,price:p,codes:c});
  displayProducts();
}

function displayProducts(){
  const div=document.getElementById("productsList");
  div.innerHTML="";
  products.forEach((prod,i)=>{
    const d=document.createElement("div");
    d.innerHTML=`${prod.game} - ${prod.name} - ₹${prod.price} | Codes: ${prod.codes.join(", ")} <button onclick="deleteProduct(${i})">Delete</button>`;
    div.appendChild(d);
  });
}

function deleteProduct(index){
  products.splice(index,1);
  displayProducts();
}

// Orders can be tracked when connected with real order system (future upgrade)
function displayOrders(){
  const div=document.getElementById("ordersList");
  div.innerHTML="";
  orders.forEach((o,i)=>{
    const d=document.createElement("div");
    d.innerHTML=`${o.game} - ${o.product} - ${o.qty} - Player ID: ${o.playerID} - ₹${o.price}`;
    div.appendChild(d);
  });
}
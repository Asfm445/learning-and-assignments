import { cartProducts,addCart, addMultiple } from "../data/cart-quantity.js";
import products from "../data/products.js";
import { find } from "./utilitis/filter.js";
import { formatCurrency } from "./utilitis/money.js";
const root=document.querySelector(".products-grid")
let html="";
products.forEach((product,i)=>{
  let filteredChart=find(product.id,cartProducts)
  let context=`
<div class="product-container" >
    <div class="product-imaage-container">
            <img class="product-image"
              src=${product.image}>
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src=${product.stars()}>
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${product.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select id=${product.id} class=sel-${product.id}>
              ${generateOption(filteredChart.length>0?filteredChart[0].Quantity:1)}
            </select>
          </div>
          ${product.extraInfo()}
          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary" id=${i}>
            Add to Cart
          </button>
</div>
`;
    html+=context;
})


root.innerHTML=html;

const cart=document.querySelector(".cart-quantity");
let cartQuantity=0;
const addToCart=document.querySelectorAll(".add-to-cart-button")
const added=document.querySelectorAll(".added-to-cart")
for(let i=0;i<addToCart.length;i++){
  let now=added[i]
  addToCart[i].addEventListener("click",(e)=>{
    now.style.opacity="1";
    setTimeout(()=>{
      now.style.opacity="0";
    },1000)
    let i=e.target.getAttribute("id");
    cartQuantity=0;
    cartProducts.forEach(v=>cartQuantity+=v.Quantity)
    addCart(products[i].id);
    cartQuantity=0;
    cartProducts.forEach(v=>cartQuantity+=v.Quantity)
    cart.innerHTML=cartQuantity;
  })
}
cartProducts.forEach(v=>cartQuantity+=v.Quantity)
cart.innerHTML=cartQuantity;

let options=document.querySelectorAll("select")
options.forEach((i)=>{
  // console.log(i)
  i.addEventListener("change",(e)=>{
    let id=e.target.getAttribute("id")
    let filteredChart2=find(id,cartProducts)
    cartQuantity=0;
    addMultiple(id,Number(e.target.value))
    cartProducts.forEach(v=>cartQuantity+=v.Quantity)
    cart.innerHTML=cartQuantity;
    document.querySelector(`.sel-${id}`).innerHTML=generateOption(filteredChart2.length>0?filteredChart2[0].Quantity:1)
  })
})
function generateOption(p){
  let opHtml=''
  let sel='selected'
  for(let i=1;i<=10;i++){
    opHtml+=`<option ${i===p?sel:''} value="${i}">${i}</option>`
  }
  return opHtml
}

//${filteredChart.length>0?filteredChart[0].Quantity:1}
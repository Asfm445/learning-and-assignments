export let cartProducts;
loadFromStorage()
export function loadFromStorage(){
    cartProducts=JSON.parse(localStorage.getItem("cartProducts"))||
[{
    id:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    Quantity:2,
    deliveryOptionId:"1"
},
{
    id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    Quantity:1,
    deliveryOptionId:"2"
},
];
}
export function saveToLocalStorage(){
    localStorage.setItem("cartProducts",JSON.stringify(cartProducts))
}
export function removeFromCart(id){
    cartProducts.forEach((val,i)=>{
        if(val.id===id){
            cartProducts.splice(i,1)
        }
    })
    saveToLocalStorage()
}
export function addCart(id){
    let matching;
  
      cartProducts.forEach((item)=>{
          if(id===item.id){
              matching=item;
          }
      })
      if(matching){
          matching.Quantity+=1
      }else{
          cartProducts.push({
            id:id,
            Quantity:1,
            deliveryOptionId:"1"
            })
      }
      saveToLocalStorage()
  }

export function updatedeliveryOptionId(id,deliveryOptionId){
    let matching;
  
      cartProducts.forEach((item)=>{
          if(id===item.id){
              matching=item;
          }
      })
      matching.deliveryOptionId=deliveryOptionId;
      saveToLocalStorage()
  }
export function addMultiple(id,num){
    let bool=true
    cartProducts.forEach((i)=>{
        if(i.id===id){
            bool=false
            i.Quantity=num
        }
    })
    if(bool){
        cartProducts.push({
            id:id,
            Quantity:num,
            deliveryOptionId:"1"
            })
    }
    saveToLocalStorage()
}
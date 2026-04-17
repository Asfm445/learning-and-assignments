import { renderSummery } from "../scripts/checkout.js";
import { loadFromStorage ,cartProducts} from "../data/cart-quantity.js";
import { find } from "../scripts/utilitis/filter.js";



describe('test suite: renderSummery',()=>{
    const productId1="e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
    const productId2="15b6fc6f-327a-4ec4-896f-486349e85a3d"
    beforeEach(()=>{
        spyOn(localStorage,"setItem");
        spyOn(localStorage,"getItem").and.callFake(()=>{
            return JSON.stringify([{
                id:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                Quantity:2,
                deliveryOptionId:"1"
            },
            {
                id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
                Quantity:1,
                deliveryOptionId:"2"
            },
            ])
        });
        loadFromStorage()
    })
    it('displays a cart',()=>{
        renderSummery()
        let amount=document.querySelectorAll(".cart-item-container")
        expect(amount.length).toEqual(2);
        expect(document.querySelector(".product-quantity-"+productId1).innerText)
        .toContain("Quantity: 2")
        expect(document.querySelector(".product-quantity-"+productId2).innerText)
        .toContain("Quantity: 1")
    });
    it('removes a product',()=>{
        renderSummery()
        document.querySelector(".delete-link-"+productId1).click()
        let amount=document.querySelectorAll(".cart-item-container")
        expect(amount.length).toEqual(1);
        expect(document.querySelector(".container-"+productId1)).toEqual(null);
        expect(document.querySelector(".container-"+productId2)).not.toEqual(null);
        let deletedItem=find(productId1,cartProducts)
        expect(deletedItem.length).toEqual(0);
        let leftItem=find(productId2,cartProducts)
        expect(leftItem.length).toEqual(1);
        expect(leftItem[0].id).toEqual(productId2)
        document.querySelector(".container").innerHTML='';
    });
})
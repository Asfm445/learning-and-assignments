
import { addCart,cartProducts,loadFromStorage } from "../../data/cart-quantity.js";
describe("test suite: addtocart",()=>{
    it("if an a file already exist",()=>{
        spyOn(localStorage,"setItem");
        spyOn(localStorage,"getItem").and.callFake(()=>{
            return JSON.stringify([
                {
                    id:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                    Quantity:1,
                    deliveryOptionId:"1"
                },
            ])
        });
        loadFromStorage()
        addCart("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
        expect(cartProducts[0].Quantity).toEqual(2)
        expect(cartProducts.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cartProducts[0].id).toEqual("e43638ce-6aa0-4b85-b27f-e1d07eb678c6")

    })

    it("if an a file doesn't exist",()=>{
        spyOn(localStorage,"setItem");
        spyOn(localStorage,"getItem").and.callFake(()=>{
            return JSON.stringify([])
        });
        loadFromStorage()

        addCart("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
        expect(cartProducts.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cartProducts[0].id).toEqual("e43638ce-6aa0-4b85-b27f-e1d07eb678c6")
        expect(cartProducts[0].Quantity).toEqual(1)
    })
})
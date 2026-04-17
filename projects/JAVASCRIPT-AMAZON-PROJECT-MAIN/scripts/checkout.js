import {
  cartProducts,
  removeFromCart,
  saveToLocalStorage,
  updatedeliveryOptionId,
} from "../data/cart-quantity.js";
import products from "../data/products.js";
import "../data/backend-practice.js";
import { formatCurrency } from "./utilitis/money.js";
import deliveryOption from "../data/deliveryOption.js";
import { paymentSummery } from "./checkout/payment-summery.js";
import { find } from "./utilitis/filter.js";
// import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
export function renderSummery() {
  let newDeliveryDate;
  let newcart;
  function findIndex(id, arr) {
    arr.forEach((val, i) => {
      if (val.id == id) {
        return i;
      }
    });
  }
  function generateCartHtml() {
    let html = "";
    const app = document.querySelector(".order-summary");
    cartProducts.forEach((v) => {
      newcart = find(v.id, products);
      newDeliveryDate = find(v.deliveryOptionId, deliveryOption);
      let today = dayjs();
      let deliveryDay = today.add(newDeliveryDate[0].deliveryDate, "days");
      let dateString = deliveryDay.format("dddd, MMMM D");
      const content = `
    <div class="cart-item-container container-${v.id}">
        <div class="delivery-date">
            Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
            <img class="product-image"
            src=${newcart[0].image}>

            <div class="cart-item-details">
            <div class="product-name">
                ${newcart[0].name}
            </div>
            <div class="product-price">
                $${formatCurrency(newcart[0].priceCents)}
            </div>
            <div class="product-quantity product-quantity-${newcart[0].id}">
                <span>
                Quantity: <span class="quantity-label quantity-${v.id}">${
        v.Quantity
      }</span>
                </span>
                <input type="number" class="quantity-update-input hide update-input-${
                  v.id
                }" value="${v.Quantity}" name='update'>
                <span class="update-quantity-link link-primary">
                Update
                </span>
                <span class="delete-quantity-link link-primary delete-link delete-link-${
                  v.id
                }" id='${v.id}'>
                Delete
                </span>
            </div>
            </div>

            <div class="delivery-options">
            <div class="delivery-options-title">
                Choose a delivery option:
            </div>
            ${deliveryHtml(newcart, v)}
            </div>
        </div>
    </div>
`;
      html += content;
    });
    app.innerHTML = html;
  }
  generateCartHtml();
  function deliveryHtml(newcart, v) {
    let html = "";
    deliveryOption.forEach((delivery) => {
      let today = dayjs();
      let deliveryDay = today.add(delivery.deliveryDate, "days");
      let dateString = deliveryDay.format("dddd, MMMM D");
      let price = delivery.priceCents
        ? `$${formatCurrency(delivery.priceCents)}-`
        : "FREE ";
      let checked;
      if (v.deliveryOptionId === delivery.id) {
        checked = "checked";
      }
      html += `
            <div class="delivery-option">
                <input type="radio" ${checked}
                data-product-id='${newcart[0].id}' 
                data-delivery-option-id='${delivery.id}'
                class="delivery-option-input"
                name="delivery-option-${newcart[0].id}">
                <div>
                <div class="delivery-option-date">
                    ${dateString}
                </div>
                <div class="delivery-option-price">
                    ${price}Shipping
                </div>
                </div>
            </div>
        `;
    });
    return html;
  }

  let deleteLink = document.querySelectorAll(".delete-link");
  deleteLink.forEach((link) => {
    link.addEventListener("click", (e) => {
      let id = e.target.getAttribute("id");
      removeFromCart(id);
      document.querySelector(".container-" + id).remove();
      document.querySelector(
        ".return-to-home-link"
      ).innerHTML = `${cartProducts.length} items`;
      paymentSummery();
    });
  });
  let updateLink = document.querySelectorAll(".update-quantity-link");
  updateLink.forEach((link, i) => {
    link.addEventListener("click", () => {
      link.innerHTML = "save";
      let updateInput = document.querySelector(
        ".update-input-" + cartProducts[i].id
      );
      updateInput.classList.remove("hide");
      let q = document.querySelector(".quantity-" + cartProducts[i].id);
      q.classList.add("hide");
      link.addEventListener("click", () => {
        link.innerHTML = "update";
        cartProducts[i].Quantity = Number(updateInput.value);
        q.innerHTML = cartProducts[i].Quantity;
        q.classList.remove("hide");
        updateInput.classList.add("hide");
        saveToLocalStorage();
        paymentSummery();
        renderSummery();
      });
    });
  });
  document.querySelector(
    ".return-to-home-link"
  ).innerHTML = `${cartProducts.length} items`;
  const radioInput = document.querySelectorAll(".delivery-option-input");
  radioInput.forEach((radio) => {
    radio.addEventListener("click", () => {
      let productId = radio.dataset.productId;
      let deliveryOptionId = radio.dataset.deliveryOptionId;
      updatedeliveryOptionId(productId, deliveryOptionId);
      renderSummery();
      paymentSummery();
    });
  });
}
renderSummery();
paymentSummery();

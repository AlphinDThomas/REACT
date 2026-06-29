//onChange = event handler used primarily with form elements
//           ex: <input>, <textarea>, <select>, <radio>
//           Triggers a function everytime the value of the input changes

import React, { useState } from 'react';

function MyComponent() {

  const [name, setName] = useState("Guest");
  const [quantity, setQuantity] = useState("0");
  const [comment, setComment] = useState("");
  const [payment , setPayment] = useState("");
  const [shipping, setShipping] = useState("")

  function handleNameChange(event){
    setName(event.target.value);
  }

  function handleQuantityChange(event){
    setQuantity(event.target.value);
  }

  function handleCommentChange(event){
    setComment(event.target.value);
  }

  function handlePaymentChange(event){
    setPayment(event.target.value);
  }

  function handleShipping(){
    setShipping(event.target.value)
  }
  return (
    <div>
      <input value={name} onChange={handleNameChange}></input>
      <p>Name: {name}</p>

      <input value={quantity} onChange={handleQuantityChange} type="number"></input>
      <p>Quantity : {quantity}</p>

      <textarea value={comment} onChange={handleCommentChange} 
      placeholder='Instructions'></textarea>
      <p>Comment: {comment}</p>

      <select value={payment} onChange={handlePaymentChange}>
        <option vlaue="">Select an option</option>
        <option value="Visa">Visa</option>
        <option value="MasterCard">MasterCard</option>
        <option value="Giftcard">Giftcard</option>
      </select>
      <p> Payment: {payment} </p>

      <label>
        <input type="radio" value="Pickup"
        checked={shipping=="Pickup"} onChange={handleShipping}></input>
        Pickup
      </label>

      <label>
        <input type="radio" value="Delivery" 
        checked={shipping==="Delivery"} onChange={handleShipping}>
        </input>
        Delivery
      </label>
      <p>Shipping = {shipping}</p>


    </div>
  );
}

export default MyComponent
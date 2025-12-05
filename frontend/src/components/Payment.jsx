import React, { useState } from "react";
import payment from "../Css/Payment.module.css";

export default function Payment() {
  const [openBox, setOpenBox] = useState(null);
  const [selected, setSelected] = useState("cash"); // default selected

  const toggleBox = (value) => {
    setSelected(value);          // radio button select
    setOpenBox(openBox === value ? null : value);  // div open/close
  };
const pay=()=>{
  localStorage.setItem("paid",selected);
  

}
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>Select Payment Method</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px", width: "100%" }}>

        {/* CREDIT / DEBIT */}
        <div>
          <div
            className={payment.inpdiv}
            onClick={() => toggleBox("credit")}
          >
            <input
              type="radio"
              name="payment"
              value="credit"
              checked={selected === "credit"}
              readOnly
            />  
            <p>Credit / Debit Card</p>
            <span className={payment.arrow}>{openBox === "credit"?" ▲ ":"▼"}</span>
          </div>

          <div
            className={`${payment.expandBox} ${openBox === "credit" ? payment.open : ""}`}
          >
            <p>Enter your card details after selecting this option.</p>
          </div>
        </div>

        {/* UPI */}
        <div>
          <div
            className={payment.inpdiv}
            onClick={() => toggleBox("upi")}
          >
            <input
              type="radio"
              name="payment"
              value="upi"
              checked={selected === "upi"}
              readOnly
            />
            <p>UPI / Google Pay / PhonePe</p>
            <span className={payment.arrow}>{openBox === "upi"?" ▲ ":"▼"}</span>
          </div>

          <div
            className={`${payment.expandBox} ${openBox === "upi" ? payment.open : ""}`}
          >
            <p>UPI payment options will appear here.</p>
          </div>
        </div>

        {/* NET BANKING */}
        <div>
          <div
            className={payment.inpdiv}
            onClick={() => toggleBox("net")}
          >
            <input
              type="radio"
              name="payment"
              value="net"
              checked={selected === "net"}
              readOnly
            />
            <p>Net Banking</p>
            <span className={payment.arrow}>{openBox === "net"?" ▲ ":"▼"}</span>
          </div>

          <div
            className={`${payment.expandBox} ${openBox === "net" ? payment.open : ""}`}
          >
            <p>Select your bank after choosing this option.</p>
          </div>
        </div>

        {/* PAYPAL */}
        <div>
          <div
            className={payment.inpdiv}
            onClick={() => toggleBox("paypal")}
          >
            <input
              type="radio"
              name="payment"
              value="paypal"
              checked={selected === "paypal"}
              readOnly
            />
            <p>PayPal</p>
            <span className={payment.arrow}>{openBox === "paypal"?" ▲ ":"▼"}</span>
          </div>

          <div
            className={`${payment.expandBox} ${openBox === "paypal" ? payment.open : ""}`}
          >
            <p>Login with your PayPal account.</p>
          </div>
        </div>

        {/* CASH */}
        <div>
          <div
            className={payment.inpdiv}
            onClick={() => toggleBox("cash")}
          >
            <input
              type="radio"
              name="payment"
              value="cash"
              checked={selected === "cash"}
              readOnly
            />
            <p>Cash on Arrival</p>
            <span className={payment.arrow}>{openBox === "cash"?" ▲ ":"▼"}</span>
          </div>

          <div
            className={`${payment.expandBox} ${openBox === "cash" ? payment.open : ""}`}
          >
            <p>Pay cash when your order arrives.</p>
          </div>
        </div>

      </div>

      <button
        style={{
          width: "max-content",
          marginTop: "10vh",
          padding: "12px 26px",
          borderRadius: "10px",
          background: "#007bff",
          color: "white",
          border: "none",
          fontSize: "16px",
          cursor: "pointer",
        }}
       onClick={()=>{pay()}}>
        Proceed to Pay
      </button>
    </div>
  );
}

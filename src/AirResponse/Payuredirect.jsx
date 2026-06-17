import CryptoJS from "crypto-js";

const PAYU_KEY =
  process.env.REACT_APP_PAYU_KEY || "gtKFFx";

const PAYU_SALT =
  process.env.REACT_APP_PAYU_SALT || "4R38IvwiV57FwVpsgOvTXBdLE4tHUXFW";

const PAYU_URL =
  process.env.REACT_APP_PAYU_URL ||
  "https://test.payu.in/_payment";

const SUCCESS_URL = 
  process.env.REACT_APP_PAYU_SUCCESS || 
  `${window.location.origin}/payment-success?source=payu`;

const FAILURE_URL =
  process.env.REACT_APP_PAYU_FAILURE ||
  `${window.location.origin}/payment-failure`;

export const redirectToPayU = ({
  bookingId,
  amount,
  firstName,
  lastName = "",
  email,
  phone,
  productInfo = "Flight",
  userKey = "",
  bookingKey = "",
}) => {
  try {
    const txnid = `${bookingId}_${Date.now()}`;

    const finalAmount = Number(amount).toFixed(2);

    // SAME HASH FORMAT AS .NET
    const hashString =
      `${PAYU_KEY}|${txnid}|${finalAmount}|${productInfo}|${firstName}|${email}|${userKey}|${bookingKey}||||||${PAYU_SALT}`;

    console.log("PayU Hash String:", hashString);

    const hash = CryptoJS.SHA512(hashString).toString();

    const fields = {
      key: PAYU_KEY,
      txnid: txnid,

      amount: finalAmount,
      productinfo: productInfo,

      firstname: firstName,
      lastname: lastName,

      email: email,
      phone: phone,

      udf1: userKey,
      udf2: bookingKey,
      udf3: "",
      udf4: "",
      udf5: "",
      surl: SUCCESS_URL,
      furl: FAILURE_URL,

      hash: hash,

      service_provider: "payu_paisa",
    };

    console.log("PayU Request:", fields);

    const form = document.createElement("form");
    form.method = "POST";
    form.action = PAYU_URL;

    Object.entries(fields).forEach(([name, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value ?? "";
      form.appendChild(input);
    });

    document.body.appendChild(form);

    console.log("Redirecting To PayU...");
    form.submit();
  } catch (error) {
    console.error("PayU Redirect Error:", error);
  }
};

export default redirectToPayU;
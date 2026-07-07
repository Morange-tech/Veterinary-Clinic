// Lightweight mock payment gateway for frontend integration.
// The implementation mimics a real gateway: initiate -> pending -> poll -> final state.

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const normalizePhone = (phone = "") => phone.replace(/[^+\d]/g, "").trim();
const generateTransactionReference = () => `TX-${Date.now()}-${Math.floor(Math.random() * 100000)}`;

// In-memory transaction store (frontend-only mock)
const txStore = {};

// Initiate a payment. Returns a pending transaction reference and a human payment request message.
export const initiatePayment = async ({ method, amount, paymentPhone, cardDetails }) => {
  await delay(700);
  const phone = normalizePhone(paymentPhone || "");
  const ref = generateTransactionReference();
  const now = new Date().toISOString();

  txStore[ref] = {
    reference: ref,
    method,
    amount,
    phone: phone || null,
    status: "pending",
    created_at: now,
    updated_at: now,
    attempts: 0,
  };

  // Simulate async gateway finalization after a short interval.
  // The resolution happens independently; frontend will poll with pollPayment().
  (async () => {
    // random resolution delay between 2.5s and 6s
    const resolveAfter = 2500 + Math.floor(Math.random() * 3500);
    await delay(resolveAfter);
    const success = Math.random() > 0.12; // ~88% success
    txStore[ref].status = success ? "successful" : "failed";
    txStore[ref].transaction_reference = ref;
    txStore[ref].payment_date = new Date().toISOString();
    txStore[ref].card_last4 = cardDetails?.cardNumber
      ? String(cardDetails.cardNumber).replace(/\D/g, "").slice(-4)
      : null;
    txStore[ref].updated_at = new Date().toISOString();
  })();

  return {
    success: true,
    status: "pending",
    transaction_reference: ref,
    payment_request: method === "mobile"
      ? `Payment request sent to ${phone || "your phone number"}`
      : `Card authorization started`,
    payment_phone: phone || null,
  };
};

// Poll the status of a transaction reference. Returns { status, transaction_reference, payment_date, card_last4, message }
export const pollPayment = async (transaction_reference) => {
  await delay(700);
  const tx = txStore[transaction_reference];
  if (!tx) {
    return { status: "failed", message: "Transaction not found" };
  }

  return {
    status: tx.status,
    transaction_reference: tx.transaction_reference || tx.reference,
    payment_date: tx.payment_date || null,
    card_last4: tx.card_last4 || null,
    payment_phone: tx.phone || null,
    message:
      tx.status === "pending"
        ? "Waiting for confirmation"
        : tx.status === "successful"
        ? "Payment successful"
        : tx.status === "failed"
        ? "Payment failed"
        : "Payment cancelled",
  };
};

// Backwards-compatible helper for small flows that expect one-shot behavior.
export const processPayment = async (opts) => {
  const init = await initiatePayment(opts);
  // wait for final state
  const start = Date.now();
  let res;
  while (Date.now() - start < 10000) {
    // eslint-disable-next-line no-await-in-loop
    res = await pollPayment(init.transaction_reference);
    if (res.status && res.status !== "pending") break;
    // eslint-disable-next-line no-await-in-loop
    await delay(800);
  }
  const success = res?.status === "successful";
  return {
    success,
    payment_status: res?.status === "successful" ? "paid" : "failed",
    payment_date: res?.payment_date || new Date().toISOString(),
    transaction_reference: res?.transaction_reference || init.transaction_reference,
    payment_phone: res?.payment_phone || init.payment_phone,
    card_last4: res?.card_last4 || null,
    payment_request: init.payment_request,
    message: res?.message || (success ? "Payment successful" : "Payment failed"),
  };
};

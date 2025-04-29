import checkoutNodeJssdk from "@paypal/checkout-server-sdk";

// Cấu hình PayPal Environment (Sandbox hoặc Live)
function environment() {
  const clientId = process.env.PAYPAL_CLIENT_ID!;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET!;
  return new checkoutNodeJssdk.core.SandboxEnvironment(clientId, clientSecret);
}

// Tạo PayPal Client
export const PayPalClient = new checkoutNodeJssdk.core.PayPalHttpClient(
  environment()
);

import { apiPostJson } from "./client";

export type CreateOrderResponse = {
  order_id: number;
  gateway: string;
  gateway_order_id: string;
  amount: string;
  currency: string;
  status: string;
  debug_gateway_payment_id?: string | null;
  debug_signature?: string | null;
};

export type VerifyPaymentResponse = {
  order_id: number;
  status: string;
  enrolled: boolean;
};

export async function createMockOrder(courseId: number): Promise<CreateOrderResponse> {
  return apiPostJson<{ course_id: number; gateway: "mock" }, CreateOrderResponse>("/payments/order", {
    course_id: courseId,
    gateway: "mock",
  });
}

export async function verifyMockPayment(
  orderId: number,
  gatewayPaymentId: string,
  signature: string,
): Promise<VerifyPaymentResponse> {
  return apiPostJson<
    { order_id: number; gateway_payment_id: string; signature: string },
    VerifyPaymentResponse
  >("/payments/verify", {
    order_id: orderId,
    gateway_payment_id: gatewayPaymentId,
    signature,
  });
}

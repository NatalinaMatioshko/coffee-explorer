import { apiRequest } from "./client";

export function sendContactMessage(payload: {
  name: string;
  email: string;
  message: string;
}) {
  return apiRequest<{ id: string }>("/api/contacts", {
    method: "POST",
    body: payload,
    auth: false,
  });
}

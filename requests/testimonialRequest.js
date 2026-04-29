import http from "k6/http";
import { URLS } from "../config/urls.js";

export function createTestimonialRequest(payload, token) {
  return http.post(`${URLS.testimonials}`, payload, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
}


export function approveTestimonialRequest(id, payload, token) {
  return http.put(URLS.testimonialsAdminById(id), payload, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
}

export function updateTestimonialRequest(id, payload, token) {
  return http.put(URLS.testimonialsById(id), payload, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
}

export function deleteTestimonialRequest(id, token) {
  return http.del(URLS.testimonialsById(id), null, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}




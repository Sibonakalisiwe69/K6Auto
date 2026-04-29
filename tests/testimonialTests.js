import { group, check } from "k6";
import { URLS } from '../config/urls.js';
import { getAuthToken } from "../requests/authRequest.js";
import {
  createTestimonialRequest,
  approveTestimonialRequest,
  updateTestimonialRequest,
  deleteTestimonialRequest,
} from "../requests/testimonialRequest.js";

import { PAYLOADS } from "../data/payloads.js";

function extractTestimonialId(body) {
  if (body == null || typeof body !== "object") {
    return undefined;
  }

  const candidateKeys = [ 
    "id",
    "_id",
    "Id",
    "ID",
    "testimonialId",
    "testimonial_id",
  ];

  for (const key of candidateKeys) {
    if (body[key] !== undefined) {
      return body[key];
    }
  }

  const nestedKeys = ["data", "result", "testimonial"];
  for (const key of nestedKeys) {
    if (body[key] !== undefined) {
      const id = extractTestimonialId(body[key]);
      if (id !== undefined) {
        return id;
      }
    }
  }

  for (const key in body) {
    if (Object.prototype.hasOwnProperty.call(body, key)) {
      const value = body[key];
      if (typeof value === "object" && value !== null) {
        const id = extractTestimonialId(value);
        if (id !== undefined) {
          return id;
        }
      }
    }
  }

  return undefined;
}

export const options = {
  vus: 1,
  iterations: 1,
};

export default function () {
  let token;
  let createdId;

  group("Auth - Get Token", () => {
    console.log("Auth request payload:", JSON.stringify(PAYLOADS.login));
    token = getAuthToken(PAYLOADS.login);
    console.log("Auth token:", token);

    check(token, {
      "token received": (t) => t !== undefined && t.length > 0,
    });
  });

  group("Create Testimonial", () => {
    console.log("Create testimonial payload:", JSON.stringify(PAYLOADS.testimonial.create));
    const res = createTestimonialRequest(
      JSON.stringify(PAYLOADS.testimonial.create),
      token
    );

    console.log("Create response status:", res.status);
    console.log("Create response body:", res.body);

    check(res, {
      "created successfully (201 or 200)": (r) =>
        r.status === 201 || r.status === 200,
    });

    const body = res.json();
    console.log("Create response parsed:", JSON.stringify(body, null, 2));
    createdId = extractTestimonialId(body);
    console.log("Extracted testimonial id:", createdId);

    check(createdId, {
      "id exists": (id) => id !== undefined,
    });
  });

  group("Approve Testimonial", () => {
    const approvalPayload = JSON.stringify({
      status: "approved",
      notes: "thank you",
    });
    console.log(`Approving testimonial id=${createdId} with payload:`, approvalPayload);
    const res = approveTestimonialRequest(createdId, approvalPayload, token);

    console.log("Approve response status:", res.status);
    console.log("Approve response body:", res.body);

    check(res, {
      "approved successfully (200 or 204)": (r) =>
        r.status === 200 || r.status === 204,
    });
  });

  group("Update Testimonial", () => {
    console.log(`Updating testimonial id=${createdId} with payload:`, JSON.stringify(PAYLOADS.testimonial.update));
    const res = updateTestimonialRequest(
      createdId,
      JSON.stringify(PAYLOADS.testimonial.update),
      token
    );

    console.log("Update response status:", res.status);
    console.log("Update response body:", res.body);

    check(res, {
      "updated successfully (200)": (r) => r.status === 200,
    });
  });

  group("Delete Testimonial", () => {
    console.log(`Deleting testimonial id=${createdId}`);
    const res = deleteTestimonialRequest(createdId, token);

    console.log("Delete response status:", res.status);
    console.log("Delete response body:", res.body);

    check(res, {
      "deleted successfully (200 or 204)": (r) =>
        r.status === 200 || r.status === 204,
    });
  });
}
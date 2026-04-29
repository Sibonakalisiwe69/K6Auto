export const URLS = {
  login: "https://www.ndosiautomation.co.za/APIDEV/login",
  profile: "https://www.ndosiautomation.co.za/APIDEV/profile",
  testimonials: "https://www.ndosiautomation.co.za/APIDEV/testimonials",
  testimonialsById: (id) =>
    `https://www.ndosiautomation.co.za/APIDEV/testimonials/${id}`,
  testimonialsAdminById: (id) =>
    `https://www.ndosiautomation.co.za/APIDEV/admin/testimonials/${id}`,
};
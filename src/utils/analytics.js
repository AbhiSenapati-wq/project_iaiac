export const initGA = () => {
  console.log("Analytics ready");
};

export const trackPageView = (path, title) => {
  console.log(`Page view: ${path}`);
};

export const trackEvent = (category, action, label) => {
  console.log(`Event: ${category} - ${action} - ${label}`);
};

export const trackClick = (label) => {
  console.log(`Click: ${label}`);
};

export const trackFormSubmit = (formName) => {
  console.log(`Form submit: ${formName}`);
};

export const trackSearch = (query) => {
  console.log(`Search: ${query}`);
};

export const trackDownload = (fileName) => {
  console.log(`Download: ${fileName}`);
};

export const trackEnquiry = (course) => {
  console.log(`Enquiry: ${course}`);
};

export const trackArticleRead = (title) => {
  console.log(`Article read: ${title}`);
};

export const trackVideoPlay = (title) => {
  console.log(`Video play: ${title}`);
};

export const trackShare = (platform, content) => {
  console.log(`Share: ${platform} - ${content}`);
};

export const trackSignup = (method) => {
  console.log(`Signup: ${method}`);
};

export const trackLogin = (method) => {
  console.log(`Login: ${method}`);
};

export const trackCourseView = (course) => {
  console.log(`Course view: ${course}`);
};

export const trackButtonClick = (label) => {
  console.log(`Button click: ${label}`);
};

export const trackFilter = (filterName, value) => {
  console.log(`Filter: ${filterName} - ${value}`);
};

export const trackScroll = (depth) => {
  console.log(`Scroll depth: ${depth}%`);
};

export const trackError = (error) => {
  console.log(`Error: ${error}`);
};

const getValidImageUrl = (url) => {
  if (!url) return "https://placehold.co/600x600?text=ASILO";

  // If already has params, append with &
  if (url.includes("?")) {
    return url + "&auto=format&fit=crop&w=800&q=80";
  }

  // Otherwise add params
  return url + "?auto=format&fit=crop&w=800&q=80";
};
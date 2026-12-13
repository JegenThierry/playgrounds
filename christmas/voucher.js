const voucher = {
  encode({ gift, from }) {
    const json = JSON.stringify({ g: gift, f: from });
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    for (const b of bytes) binary += String.fromCharCode(b);
    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  },

  decode(param) {
    try {
      const base64 = param.replace(/-/g, "+").replace(/_/g, "/");
      const binary = atob(base64);
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      const data = JSON.parse(new TextDecoder().decode(bytes));
      return {
        gift: String(data.g || "")
          .trim()
          .slice(0, 80),
        from: String(data.f || "")
          .trim()
          .slice(0, 40),
      };
    } catch {
      return null;
    }
  },

  fromLocation() {
    const param = new URLSearchParams(location.search).get("v");
    return param ? voucher.decode(param) : null;
  },
};

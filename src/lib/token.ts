import Cookies from "js-cookie";

// Save Id
export const setId = (id: string) => {
  Cookies.set("trd.ast", `trdAst${id}`, {
    secure: true,
    sameSite: "strict",
    expires: 7,
  })
}

// Get UserId
export const getId = () => {
  const original = Cookies.get("trd.ast");
  if (original) {
    const userId = original.slice(6);
    return userId
  } else {
    return null
  }
}

// Delete UserId
export const deleteId = () => {
  Cookies.remove("trd.ast")
}

// Set Cookie
export const setCookie = (name: string, value: string, days?: number) => {
  Cookies.set(name, value, {
    expires: days,
    sameSite: "lax",
  });
};

// Get Cookie
export const getCookie = (name: string) => {
  return Cookies.get(name);
};

// Remove Cookie
export const removeCookie = (name: string) => {
  Cookies.remove(name);
};

// Constants
export const adminCookie = "7fKq9zT_vL2xP0a";

// Check Admin
export const isAdmin = (): boolean => {
  const cookieValue = getCookie("expert");
  return cookieValue === adminCookie;
};
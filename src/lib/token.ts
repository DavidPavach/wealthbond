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
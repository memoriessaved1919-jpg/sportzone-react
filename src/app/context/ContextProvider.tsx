import { ReactNode, useState } from "react";
import Cookies from "js-cookie";
import { Member } from "../../lib/types/member";
import { GlobalContext } from "../hooks/useGlobals";

const ContextProvider = ({ children }: { children: ReactNode }) => {
  // token muddati tugagan bo'lsa (cookie yo'q), eski foydalanuvchi ma'lumotini ham o'chiramiz
  const cookie = Cookies.get("accessToken");
  if (!cookie) localStorage.removeItem("memberData");

  const [authMember, setAuthMember] = useState<Member | null>(
    localStorage.getItem("memberData")
      ? JSON.parse(localStorage.getItem("memberData") as string)
      : null
  );
  // 19-bosqichda buyurtmalar ro'yxatini qayta yuklash uchun ishlatiladi
  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());

  return (
    <GlobalContext.Provider
      value={{ authMember, setAuthMember, orderBuilder, setOrderBuilder }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;

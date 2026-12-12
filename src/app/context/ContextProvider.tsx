import { ReactNode, useEffect, useState } from "react";
import Cookies from "js-cookie";
import { Member } from "../../lib/types/member";
import { GlobalContext } from "../hooks/useGlobals";
import MemberService from "../services/MemberService";

const ContextProvider = ({ children }: { children: ReactNode }) => {
  // token muddati tugagan bo'lsa (cookie yo'q), eski foydalanuvchi ma'lumotini ham o'chiramiz
  const cookie = Cookies.get("accessToken");
  if (!cookie) localStorage.removeItem("memberData");

  // 1) localStorage — sahifa darhol chiqishi uchun vaqtinchalik nusxa
  const [authMember, setAuthMember] = useState<Member | null>(
    localStorage.getItem("memberData")
      ? JSON.parse(localStorage.getItem("memberData") as string)
      : null
  );
  // 19-bosqichda buyurtmalar ro'yxatini qayta yuklash uchun ishlatiladi
  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());

  // 2) backend — haqiqiy ma'lumot: sayt ochilganda nusxani yangisi bilan almashtiramiz
  useEffect(() => {
    if (!cookie) return;

    const member = new MemberService();
    member
      .getMemberDetail()
      .then((data) => setAuthMember(data))
      .catch((err) => {
        console.log(err);
        // faqat token yaroqsiz bo'lsa (401) logout qilamiz;
        // backend o'chiq bo'lsa (tarmoq xatosi) eski nusxa qolaveradi
        if (err.response?.status === 401) {
          localStorage.removeItem("memberData");
          setAuthMember(null);
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <GlobalContext.Provider
      value={{ authMember, setAuthMember, orderBuilder, setOrderBuilder }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;

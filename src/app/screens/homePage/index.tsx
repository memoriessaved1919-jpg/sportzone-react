import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import Statistics from "./Statistics";
import ShopBySport from "./ShopBySport";
import PopularProducts from "./PopularProducts";
import NewProducts from "./NewProducts";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import { setNewProducts, setPopularProducts, setTopUsers } from "./slice";
import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import { CartItem } from "../../../lib/types/search";
import "../../../css/home.css";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularProducts: (data: Product[]) => dispatch(setPopularProducts(data)),
  setNewProducts: (data: Product[]) => dispatch(setNewProducts(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),
});

interface HomePageProps {
  onAdd: (item: CartItem) => void;
}

export default function HomePage(props: HomePageProps) {
  const { onAdd } = props;
  const { setPopularProducts, setNewProducts, setTopUsers } = actionDispatch(
    useDispatch()
  );

  useEffect(() => {
    // Backend server data fetch => Data
    const product = new ProductService();

    product
      .getProducts({ page: 1, limit: 4, order: "productViews" })
      .then((data) => setPopularProducts(data))
      .catch((err) => console.log(err));

    product
      .getProducts({ page: 1, limit: 4, order: "createdAt" })
      .then((data) => setNewProducts(data))
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getTopUsers()
      .then((data) => setTopUsers(data))
      .catch((err) => console.log(err));

    // faqat sahifa birinchi ochilganda bir marta ishlashi kerak
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="homepage">
      <Statistics />
      <ShopBySport />
      <PopularProducts onAdd={onAdd} />
      <NewProducts onAdd={onAdd} />
      <Advertisement />
      <ActiveUsers />
    </div>
  );
}

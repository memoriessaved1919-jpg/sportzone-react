import Statistics from "./Statistics";
import ShopBySport from "./ShopBySport";
import PopularProducts from "./PopularProducts";
import NewProducts from "./NewProducts";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import "../../../css/home.css";

export default function HomePage() {
  return (
    <div className="homepage">
      <Statistics />
      <ShopBySport />
      <PopularProducts />
      <NewProducts />
      <Advertisement />
      <ActiveUsers />
    </div>
  );
}

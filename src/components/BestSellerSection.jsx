import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";
import Loading from "./Loading";
import api from "../service/api";

export default function BestsellersSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const apiUrl = "/products";

        const response = await api.get(apiUrl);

        // Dữ liệu API nằm trong response.data
        setProducts(response.data);
        console.log(response.data);
        setLoading(false);
      } catch (err) {
        setError("Không thể tải dữ liệu sản phẩm.");
        setLoading(false);
        console.error("Lỗi khi gọi API:", err);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <div style={{ color: "red" }}>Lỗi: {error}</div>;
  }
  return (
    <section className="py-12 px-4 md:px-8 bg-base-200">
      <h2 className="text-2xl md:text-3xl font-medium text-center mb-10 text-base-content font-[Montserrat]">
        SẢN PHẨM BÁN CHẠY NHẤT
      </h2>

      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.slice(0, 4).map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            description={product.description}
            img={product.img}
          />
        ))}
      </div>

      <div className="text-center mt-10">
        <Link
          to="/products"
          className="text-base font-normal text-base-content font-[Montserrat] link-slide-underline"
        >
          Xem toàn bộ sản phẩm bán chạy
        </Link>
      </div>
    </section>
  );
}

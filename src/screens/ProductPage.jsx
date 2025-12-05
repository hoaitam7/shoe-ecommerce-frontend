import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";
import api from "../service/api";
import Filter from "../components/Filter";

export default function ProductPage() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [title, setTitle] = useState("Tất cả Sản phẩm");

  // ✅ Tự động lọc theo URL
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = {};
        const categoryId = searchParams.get("categoryId");
        const search = searchParams.get("search") || "";
        const minPrice = searchParams.get("minPrice");
        const maxPrice = searchParams.get("maxPrice");

        if (categoryId) params.categoryId = categoryId;
        if (search) params.search = search;
        if (minPrice) params.minPrice = minPrice;
        if (maxPrice) params.maxPrice = maxPrice;

        const productResponse = await api.get("/products", { params });
        setProducts(productResponse.data);

        if (categoryId) {
          const categoryResponse = await api.get("/categories");
          const found = categoryResponse.data.find(
            (cat) => cat.id.toString() === categoryId
          );
          setTitle(
            found
              ? `Sản phẩm theo danh mục: ${found.name}`
              : "Danh mục không tồn tại"
          );
        } else if (search) {
          setTitle(`Kết quả tìm kiếm cho "${search}"`);
        } else {
          setTitle("Tất cả Sản phẩm");
        }
      } catch (err) {
        console.error("Lỗi khi gọi API:", err);
        setError("Không thể tải dữ liệu sản phẩm.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams]);

  if (loading) return <Loading />;
  if (error)
    return <div className="text-red-500 text-center py-4">{error}</div>;

  return (
    <div className="product-list-page px-4">
      <h2 className="text-2xl md:text-3xl mt-6 font-medium text-center mb-8">
        {title}
      </h2>
      <Filter />
      {products.length === 0 ? (
        <div className="text-center text-gray-500 py-6">
          Không tìm thấy sản phẩm nào.
        </div>
      ) : (
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 mb-5">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              name={p.name}
              price={p.price}
              img={p.img}
            />
          ))}
        </div>
      )}
    </div>
  );
}

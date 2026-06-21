import { useEffect, useState } from "react";
import { getCategories } from "../../services/categoryService";
import { getProducts } from "../../services/productService";
import type { Category } from "../../types/category";
import type { Product } from "../../types/product";
import { motion } from "framer-motion";
import styles from "./Home.module.css";
import { useNavigate } from "react-router-dom";
function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
  try {
    const categoryData = await getCategories();
    const productData = await getProducts();

    console.log("Categories:", categoryData);
    console.log("Products:", productData);

    setCategories(categoryData);
    setProducts(productData);
  } catch (err) {
    console.error(err);
  }
};
  return (
    <div className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className={styles.heroContent}
        >
          <span className={styles.badge}>
            ✨ Premium Shopping Experience
          </span>

          <h1>
            Shop the
            <br />
            Future
          </h1>

          <p>
            Discover premium electronics, fashion,
            accessories and lifestyle products all
            in one place.
          </p>

          <button className={styles.heroBtn} onClick={() => navigate("/products")}>
            Explore Products
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className={styles.heroImage}
        >
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            alt="Featured Product"
          />
        </motion.div>
      </section>

      {/* CATEGORIES */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          Shop by Category
        </h2>

        <div className={styles.categoryGrid}>
          {categories.map((c) => (
            <motion.div
              key={c.id}
              whileHover={{ y: -8 }}
              className={styles.categoryCard}
            >
              <img
                src={c.imageUrl}
                alt={c.name}
                className={styles.categoryImage}
              />

              <h3>{c.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Trending Products
          </h2>

          <button className={styles.viewAllBtn} onClick={() => navigate("/products")}>
            View All
          </button>
        </div>

        <div className={styles.productGrid}>
          {products.map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ y: -10 }}
              className={styles.productCard}
            >
              <img
                src={p.imageUrl}
                alt={p.name}
                className={styles.productImage}
              />

              <div className={styles.productBody}>
                <h3>{p.name}</h3>

                <p className={styles.productPrice}>
                  ₹{p.price}
                </p>

                <button className={styles.addBtn} onClick={() => navigate(`/login/${p.id}`)}>
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
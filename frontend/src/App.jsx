import axios from "axios";
import { useState, useEffect } from "react";
import PaymentButton from "./PaymentButton";

const App = () => {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products/get-item")
      .then((res) => {
        setProduct(res.data.product);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#f4f6f8",
      padding: "40px 20px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "24px",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    card: {
      backgroundColor: "#fff",
      borderRadius: "14px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
      padding: "18px",
      display: "flex",
      flexDirection: "column",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
    },
    image: {
      width: "100%",
      height: "220px",
      objectFit: "cover",
      borderRadius: "10px",
      marginBottom: "14px",
    },
    category: {
      fontSize: "0.7rem",
      color: "#777",
      textTransform: "uppercase",
      letterSpacing: "1px",
      fontWeight: "600",
      marginBottom: "6px",
    },
    title: {
      fontSize: "1.1rem",
      fontWeight: "700",
      color: "#111",
      marginBottom: "8px",
    },
    description: {
      fontSize: "0.9rem",
      color: "#555",
      lineHeight: "1.5",
      marginBottom: "14px",
      flexGrow: 1,
    },
    price: {
      fontSize: "1.2rem",
      fontWeight: "700",
      color: "#000",
      marginBottom: "14px",
    },
    loading: {
      textAlign: "center",
      fontSize: "1.2rem",
      paddingTop: "100px",
    },
  };

  if (!product) return <div style={styles.loading}>Loading products...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        {product.map((item) => (
          <div
            key={item._id}
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow =
                "0 16px 40px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 10px 30px rgba(0,0,0,0.08)";
            }}
          >
            <img style={styles.image} src={item.image} alt={item.name} />
            <span style={styles.category}>{item.category}</span>
            <h2 style={styles.title}>{item.name}</h2>
            <p style={styles.description}>{item.description}</p>
            <p style={styles.price}>
              {item.price.currency} {item.price.amount}
            </p>
            <PaymentButton />
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;

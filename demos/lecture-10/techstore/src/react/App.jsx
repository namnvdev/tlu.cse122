import { useEffect, useMemo, useState } from "react";
import { listProducts } from "../services/products.js";

function ProductCard({ product, onSelect }) {
  return (
    <article className="product-card card h-100">
      <div className="card-body d-flex flex-column">
        <span className="badge text-bg-light align-self-start mb-2">
          {product.category}
        </span>
        <h3 className="h5">{product.name}</h3>
        <p className="text-secondary flex-grow-1">{product.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <strong className="price">
            {product.price.toLocaleString("vi-VN")} ₫
          </strong>
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => onSelect(product)}
          >
            Xem chi tiết
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return;
    const closeOnEscape = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [product, onClose]);
  if (!product) return null;
  return (
    <div
      className="modal-backdrop-custom"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          className="btn-close float-end"
          aria-label="Đóng"
          onClick={onClose}
        />
        <span className="badge text-bg-light">{product.category}</span>
        <h2 id="modal-title" className="h4 mt-3">
          {product.name}
        </h2>
        <p>{product.description}</p>
        <strong className="price">
          {product.price.toLocaleString("vi-VN")} ₫
        </strong>
        <div className="text-end mt-4">
          <button className="btn btn-primary" onClick={onClose}>
            Đóng
          </button>
        </div>
      </section>
    </div>
  );
}

export function App({ client }) {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState({
    kind: "loading",
    message: "Đang tải sản phẩm…",
  });
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setStatus({ kind: "loading", message: "Đang tải sản phẩm…" });
    listProducts(client, controller.signal)
      .then((data) => {
        setProducts(data);
        setStatus({
          kind: "success",
          message: `${data.length} sản phẩm đã tải.`,
        });
      })
      .catch((error) => {
        if (error.name !== "CanceledError" && error.name !== "AbortError")
          setStatus({
            kind: "error",
            message: `Không tải được dữ liệu: ${error.message}`,
          });
      });
    return () => controller.abort();
  }, [client, reload]);
  const visible = useMemo(
    () =>
      products.filter((product) =>
        `${product.name} ${product.category}`
          .toLocaleLowerCase()
          .includes(query.trim().toLocaleLowerCase()),
      ),
    [products, query],
  );
  return (
    <section aria-labelledby="catalog-title">
      <div className="catalog-toolbar">
        <div>
          <h2 id="catalog-title" className="h3 mb-1">
            Danh mục sản phẩm{" "}
            <span className="badge rounded-pill text-bg-primary">React</span>
          </h2>
          <label htmlFor="react-search" className="form-label mt-3 mb-1">
            Tìm theo tên hoặc danh mục
          </label>
          <input
            id="react-search"
            className="form-control search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ví dụ: thiết bị"
          />
        </div>
        <button
          className="btn btn-outline-primary"
          disabled={status.kind === "loading"}
          onClick={() => setReload((value) => value + 1)}
        >
          Tải lại
        </button>
      </div>
      <p
        className={`status-note ${status.kind}`}
        role={status.kind === "error" ? "alert" : "status"}
      >
        {status.message}
        {status.kind === "success" &&
          query &&
          ` · ${visible.length} kết quả phù hợp.`}
      </p>
      {status.kind === "loading" ? (
        <div className="loading-panel" aria-label="Đang tải">
          <span className="spinner-border spinner-border-sm me-2" /> Đang tải
          danh sách…
        </div>
      ) : status.kind === "error" ? (
        <div className="empty-panel">Thử tải lại sau khi kiểm tra kết nối.</div>
      ) : visible.length ? (
        <div className="row g-3">
          {visible.map((product) => (
            <div className="col-12 col-md-6 col-xl-4" key={product.id}>
              <ProductCard product={product} onSelect={setSelected} />
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-panel">Không tìm thấy sản phẩm phù hợp.</p>
      )}
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

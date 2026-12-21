import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import { App } from './react/App.jsx';
import { mountVanilla } from './vanilla/app.js';

function Shell() {
  const [mode, setMode] = React.useState('react');
  const [client, setClient] = React.useState('fetch');
  const vanillaRef = React.useRef(null);
  React.useEffect(() => {
    if (mode !== 'vanilla' || !vanillaRef.current) return;
    return mountVanilla(vanillaRef.current, client);
  }, [mode, client]);
  return <>
    <header className="topbar"><a href="../../../lectures/lecture-10/index.html">← Bài giảng 10</a><span>CSE122 · TechStore</span></header>
    <main className="container py-4 py-lg-5">
      <div className="mb-4"><p className="eyebrow mb-2">FRONTEND ARCHITECTURE · LIVE DEMO</p><h1 className="display-5 fw-bold">Một giao diện, hai cách xây dựng</h1><p className="lead text-secondary">Cùng dữ liệu và thao tác: tìm kiếm, lọc, mở chi tiết sản phẩm và tải lại danh sách.</p></div>
      <div className="demo-controls card card-body mb-4"><div className="d-flex flex-wrap align-items-center gap-3">
        <fieldset className="m-0"><legend className="control-label">Cách xây dựng</legend><div className="btn-group" role="group" aria-label="Chọn cách xây dựng">
          <button className={`btn ${mode === 'vanilla' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setMode('vanilla')}>Vanilla JS</button>
          <button className={`btn ${mode === 'react' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setMode('react')}>React</button>
        </div></fieldset>
        <fieldset className="m-0"><legend className="control-label">HTTP client</legend><div className="btn-group" role="group" aria-label="Chọn HTTP client">
          <button className={`btn ${client === 'fetch' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setClient('fetch')}>Fetch</button>
          <button className={`btn ${client === 'axios' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setClient('axios')}>Axios</button>
        </div></fieldset>
        <span className="text-secondary small">Mở DevTools → Network để quan sát GET products.json.</span>
      </div></div>
      {mode === 'react' ? <App client={client} /> : <div ref={vanillaRef} />}
    </main>
    <footer className="container pb-4 text-secondary small">Dữ liệu mẫu dùng chung · Bootstrap 5 · React · Axios · Vite</footer>
  </>;
}

createRoot(document.getElementById('root')).render(<Shell />);

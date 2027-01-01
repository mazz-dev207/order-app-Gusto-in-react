export default function cart() {
  return (
    <div className="cart">
      <div className="title">
        <h2>Comanda ta</h2>
        <div className="trash">
          <svg
            fill="#7c7c7c"
            width="800px"
            height="800px"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M20 6h-3.155a.949.949 0 0 0-.064-.125l-1.7-2.124A1.989 1.989 0 0 0 13.519 3h-3.038a1.987 1.987 0 0 0-1.562.75l-1.7 2.125A.949.949 0 0 0 7.155 6H4a1 1 0 0 0 0 2h1v11a2 2 0 0 0 1.994 2h10.011A2 2 0 0 0 19 19V8h1a1 1 0 0 0 0-2zm-9.519-1h3.038l.8 1H9.681zm6.524 14H7V8h10z" />
            <path d="M14 18a1 1 0 0 1-1-1v-7a1 1 0 0 1 2 0v7a1 1 0 0 1-1 1zM10 18a1 1 0 0 1-1-1v-7a1 1 0 0 1 2 0v7a1 1 0 0 1-1 1z" />
          </svg>
          <p>Goleste coșul</p>
        </div>
      </div>
      <div className="order">
        <div className="order-details">
          <img src="../public/images/201-carbonara.webp" alt="Carbo" />
          <div className="order-text">
            <h3>Paste Carbonara</h3>
            <div className="amount">
              <button className="btn-minus">-</button>
              <p>0</p>
              <button className="btn-plus">+</button>
            </div>
          </div>
          <div className="price">
            <p>23 lei</p>
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-label="X"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </div>
      </div>
      <div className="reduction">
        <div className="icon-reduction">
          <svg
            width="100%"
            height="200"
            viewBox="0 0 100 100"
            xmlns="http://w3.org"
          >
            <circle cx="50%" cy="50%" r="40%" fill="#3b82f6" />
          </svg>
          <p>Cod de reducere</p>
        </div>
        <input type="text"></input>
      </div>
      <div className="subtotal">
        <div className="subtotal-text">
          <p>Subtotal</p>
          <p>Livrare</p>
        </div>
        <div className="subtotal-price">
          <p>32 lei</p>
          <p>12 lei</p>
        </div>
      </div>
      <div className="total">
        <h1>Total</h1>
        <h1>44 lei</h1>
      </div>
      <button className="order-btn">Finalizează Comanda</button>
      <div className="advantages">
        <div className="icons">
          <div className="icon">
            <svg
              xmlns="http://w3.org"
              viewBox="0 0 24 24"
              width="64"
              height="64"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="5.5" cy="17.5" r="3.5" />
              <circle cx="18.5" cy="17.5" r="3.5" />
              <path d="M15 6h3l2 4.5M5.5 17.5l4-7h4.5l2.5 4.5H9.5" />
              <path d="M12 10.5l-1.5-3H8" />
            </svg>
            <p>Livrare rapidă</p>
          </div>
          <div className="icon">
            <svg
              xmlns="http://w3.org"
              viewBox="0 0 120 120"
              width="120"
              height="120"
            >
              <path
                d="M60 112 C60 85, 62 60, 60 35"
                stroke="#2E7D32"
                stroke-width="3.5"
                stroke-linecap="round"
                fill="none"
              />
              <path
                d="M60 75 C35 80, 12 65, 18 42 C24 25, 48 45, 60 75 Z"
                fill="#43A047"
              />
              <path
                d="M58 73 C42 62, 30 53, 21 45"
                stroke="#1B5E20"
                stroke-width="2"
                stroke-linecap="round"
                fill="none"
              />
              <path
                d="M60 65 C85 70, 108 55, 102 32 C96 15, 72 35, 60 65 Z"
                fill="#4CAF50"
              />
              <path
                d="M62 63 C78 52, 90 43, 99 35"
                stroke="#1B5E20"
                stroke-width="2"
                stroke-linecap="round"
                fill="none"
              />
              <path
                d="M60 40 C48 28, 52 10, 60 8 C68 10, 72 28, 60 40 Z"
                fill="#66BB6A"
              />
              <path
                d="M60 38 L60 14"
                stroke="#2E7D32"
                stroke-width="1.8"
                stroke-linecap="round"
                fill="none"
              />
            </svg>
            <p>Mâncare proaspătă</p>
          </div>
          <div className="icon">
            <svg
              xmlns="http://w3.org"
              viewBox="0 0 100 100"
              width="100"
              height="100"
            >
              <path
                d="M50 8 L86 22 V48 C86 72 70 86 50 94 C30 86 14 72 14 48 V22 L50 8 Z"
                fill="#10B981"
              />
              <path
                d="M50 8 L86 22 V48 C86 72 70 86 50 94 V8 Z"
                fill="#059669"
              />
              <path
                d="M35 51 L45 61 L66 40"
                stroke="#FFFFFF"
                stroke-width="7"
                stroke-linecap="round"
                stroke-linejoin="round"
                fill="none"
              />
            </svg>
            <p>Plată sigură</p>
          </div>
        </div>
      </div>
    </div>
  );
}

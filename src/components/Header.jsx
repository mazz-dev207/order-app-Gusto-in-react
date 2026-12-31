export default function Header({ checkSearch, searchTerm }) {
  return (
    <header>
      <nav>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 800 400"
          width="800"
          height="400"
        >
          <g id="chef-hat">
            <path
              d="M 350 170
         L 347 138
         C 333 138 323 127 323 111
         C 323 85 344 77 363 89
         C 370 57 430 57 437 89
         C 456 77 477 85 477 111
         C 477 127 467 138 453 138
         L 450 170
         Q 400 174 350 170 Z"
              fill="none"
              stroke="#EE4124"
              stroke-width="15"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <rect
              x="367.5"
              y="123"
              width="13"
              height="28"
              rx="6.5"
              fill="#EE4124"
            />
            <rect
              x="393.5"
              y="112"
              width="13"
              height="39"
              rx="6.5"
              fill="#EE4124"
            />
            <rect
              x="419.5"
              y="123"
              width="13"
              height="28"
              rx="6.5"
              fill="#EE4124"
            />
          </g>

          <text
            id="brand-name"
            x="400"
            y="310"
            text-anchor="middle"
            fill="#FFFFFF"
            font-family="&#39;Montserrat&#39;, &#39;Poppins&#39;, &#39;Inter&#39;, &#39;Arial Black&#39;, Arial, sans-serif"
            font-size="146"
            font-weight="900"
            letter-spacing="4"
          >
            GUSTO
          </text>

          <text
            id="tagline"
            x="400"
            y="350"
            text-anchor="middle"
            fill="#FFFFFF"
            font-family="&#39;Montserrat&#39;, &#39;Poppins&#39;, &#39;Inter&#39;, Arial, sans-serif"
            font-size="24"
            font-weight="700"
            letter-spacing="5"
          >
            GUST BUN. ZI DE ZI.
          </text>
        </svg>
        <div className="search-bar">
          <svg
            xmlns="http://w3.org"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-label="Lupă"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            value={searchTerm}
            type="text"
            placeholder="Cauută preparate, ingrediente sau categorii"
            onChange={(e) => checkSearch(e.target.value)}
          />
        </div>
        <div className="nav-links">
          <a href="#footer">
            <svg
              xmlns="http://w3.org"
              viewBox="0 0 24 24"
              width="48"
              height="48"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 3v6a3 3 0 0 0 6 0V3" />
              <path d="M8 3v18" />

              <path d="M18 3v18" />
              <path d="M18 3a3 3 0 0 1 3 3v5a2 2 0 0 1-2 2h-1" />
            </svg>
            <span>Despre noi</span>
          </a>
          <a href="/about">
            <svg
              xmlns="http://w3.org"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Contul meu</span>
          </a>
          <span className="cart-icon">
            <svg
              xmlns="http://w3.org"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
          </span>
        </div>
      </nav>
    </header>
  );
}

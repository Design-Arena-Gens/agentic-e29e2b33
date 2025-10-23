"use client";

import { useCallback, useMemo, useState } from "react";
import { buildAmazonSearchUrl, Marketplace, Category } from "@/lib/amazon";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [marketplace, setMarketplace] = useState<Marketplace>("www.amazon.com");
  const [category, setCategory] = useState<Category | "">("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [primeOnly, setPrimeOnly] = useState<boolean>(false);

  const isDisabled = useMemo(() => query.trim().length === 0, [query]);

  const openInNewTab = useCallback((url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  }, []);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const url = buildAmazonSearchUrl({
        query,
        marketplace,
        category: category || undefined,
        minPrice: minPrice ? Number(minPrice) : undefined,
        primeOnly,
      });
      window.location.href = url;
    },
    [query, marketplace, category, minPrice, primeOnly]
  );

  const handleOpenNewTab = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const url = buildAmazonSearchUrl({
        query,
        marketplace,
        category: category || undefined,
        minPrice: minPrice ? Number(minPrice) : undefined,
        primeOnly,
      });
      openInNewTab(url);
    },
    [query, marketplace, category, minPrice, primeOnly, openInNewTab]
  );

  return (
    <div className="container">
      <header className="header">
        <div className="brand">Amazon Expensive Search</div>
      </header>

      <main className="card" style={{ marginTop: "1rem" }}>
        <form className="form" onSubmit={handleSearch}>
          <div>
            <label htmlFor="q" className="label">Keywords</label>
            <input
              id="q"
              className="input"
              placeholder="e.g., 8K TV, Rolex, workstation PC"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="market" className="label">Marketplace</label>
            <select
              id="market"
              className="select"
              value={marketplace}
              onChange={(e) => setMarketplace(e.target.value as Marketplace)}
            >
              <option value="www.amazon.com">United States (.com)</option>
              <option value="www.amazon.co.uk">United Kingdom (.co.uk)</option>
              <option value="www.amazon.de">Germany (.de)</option>
              <option value="www.amazon.ca">Canada (.ca)</option>
              <option value="www.amazon.co.jp">Japan (.co.jp)</option>
              <option value="www.amazon.com.au">Australia (.com.au)</option>
              <option value="www.amazon.it">Italy (.it)</option>
              <option value="www.amazon.es">Spain (.es)</option>
              <option value="www.amazon.fr">France (.fr)</option>
              <option value="www.amazon.in">India (.in)</option>
            </select>
          </div>

          <div>
            <label htmlFor="category" className="label">Category (optional)</label>
            <select
              id="category"
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category | "")}
            >
              <option value="">All</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="jewelry">Jewelry</option>
              <option value="luxury">Luxury Beauty</option>
              <option value="computers">Computers</option>
              <option value="toys-and-games">Toys & Games</option>
              <option value="home-garden">Home & Kitchen</option>
              <option value="health-personal-care">Health & Personal Care</option>
              <option value="sports-outdoors">Sports & Outdoors</option>
            </select>
          </div>

          <div>
            <label htmlFor="minp" className="label">Min price (optional, in local currency)</label>
            <input
              id="minp"
              className="input"
              type="number"
              min={0}
              step="1"
              placeholder="1000"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Filters</label>
            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <label style={{ display: "inline-flex", gap: "0.5rem", alignItems: "center" }}>
                <input type="checkbox" checked={primeOnly} onChange={(e) => setPrimeOnly(e.target.checked)} />
                Prime only
              </label>
            </div>
          </div>

          <div className="actions" style={{ gridColumn: "1 / -1" }}>
            <button className="button" type="submit" disabled={isDisabled}>Open Search</button>
            <button className="button secondary" onClick={handleOpenNewTab} disabled={isDisabled}>Open in New Tab</button>
          </div>
        </form>

        <p className="helper" style={{ marginTop: "0.75rem" }}>
          Results will open on Amazon, sorted by price high to low.
        </p>
      </main>

      <footer className="footer">Not affiliated with Amazon. Links generated client-side.</footer>
    </div>
  );
}

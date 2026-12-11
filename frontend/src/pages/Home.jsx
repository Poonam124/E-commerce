import React, { useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Heart,
  Sparkles,
} from "lucide-react";
import { ShopContext } from "../context/ShopContext.jsx";

/* ---------- helpers ---------- */
const getImage = (product) =>
  (Array.isArray(product?.images) && product.images[0]) ||
  (Array.isArray(product?.image) && product.image[0]) ||
  product?.image ||
  "";

const formatPrice = (price) =>
  `₹${Number(price || 0).toLocaleString("en-IN")}`;

/* ---------- small components ---------- */
const SectionHeading = ({ eyebrow, title, linkText, linkTo }) => (
  <div className="flex items-end justify-between gap-4 mb-6 sm:mb-10">
    <div>
      <p className="text-xs sm:text-sm tracking-[0.25em] uppercase text-amber-900/70 mb-2">
        {eyebrow}
      </p>
      <h2 className="prata-regular text-3xl sm:text-4xl text-gray-900">
        {title}
      </h2>
    </div>
    {linkText && (
      <Link
        to={linkTo}
        className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-amber-900 no-underline hover:gap-2 transition-all"
      >
        {linkText} <ArrowRight className="w-4 h-4" />
      </Link>
    )}
  </div>
);

const ProductCard = ({ product, badge, index = 0 }) => {
  const id = product._id || product.id;
  const img = getImage(product);

  return (
    <Link
      to={`/product/${id}`}
      className="group no-underline fade-up"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white shadow-sm group-hover:shadow-xl transition-shadow duration-300">
        {img ? (
          <img
            src={img}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl text-amber-900 bg-green-100">
            {product.name?.[0] || "P"}
          </div>
        )}

        {badge && (
          <span className="absolute top-3 left-3 bg-amber-900 text-white text-[10px] sm:text-xs tracking-wider uppercase px-3 py-1 rounded-full">
            {badge}
          </span>
        )}

        <span className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white text-amber-900 flex items-center justify-center shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="w-5 h-5" />
        </span>
      </div>

      <div className="pt-3 px-1">
        <p className="text-[11px] uppercase tracking-widest text-gray-500 mb-1">
          {product.category}
        </p>
        <h3 className="text-sm sm:text-base font-medium text-gray-900 line-clamp-1 group-hover:text-amber-900 transition-colors">
          {product.name}
        </h3>
        <p className="text-amber-900 font-semibold mt-1">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
};

const SkeletonGrid = ({ count = 4 }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="animate-pulse">
        <div className="aspect-[4/5] rounded-2xl bg-green-200/70" />
        <div className="h-3 w-1/3 bg-green-200/70 rounded mt-4" />
        <div className="h-4 w-2/3 bg-green-200/70 rounded mt-2" />
      </div>
    ))}
  </div>
);

/* ---------- page ---------- */
const Home = () => {
  const {
    products = [],
    bestSellers = [],
    loadingProducts,
    productsError,
  } = useContext(ShopContext);

  // free hosting par server so jata hai -> 4 sec se zyada lage to message dikhao
  const [slowLoad, setSlowLoad] = useState(false);
  useEffect(() => {
    if (!loadingProducts) {
      setSlowLoad(false);
      return;
    }
    const t = setTimeout(() => setSlowLoad(true), 4000);
    return () => clearTimeout(t);
  }, [loadingProducts]);

  // newest first
  const latest = useMemo(
    () =>
      [...products].sort(
        (a, b) => new Date(b.date || 0) - new Date(a.date || 0)
      ),
    [products]
  );

  const heroProducts = useMemo(() => {
    const featured = products.filter((p) => p.featured && getImage(p));
    const pool = featured.length >= 3 ? featured : latest.filter(getImage);
    return pool.slice(0, 3);
  }, [products, latest]);

  const categories = useMemo(() => {
    const map = new Map();
    products.forEach((p) => {
      if (p.category && !map.has(p.category)) {
        map.set(p.category, { name: p.category, img: getImage(p) });
      }
    });
    return Array.from(map.values()).slice(0, 4);
  }, [products]);

  const bestToShow = (bestSellers.length ? bestSellers : latest).slice(0, 8);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

  return (
    <div className="w-full bg-green-100 overflow-x-hidden">
      {/* ================= HERO ================= */}
      <section className="relative">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-green-200 blur-3xl opacity-70" />
        <div className="absolute top-40 right-0 w-80 h-80 rounded-full bg-amber-200/50 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-16 lg:py-20 grid lg:grid-cols-2 gap-10 lg:gap-6 items-center">
          {/* text */}
          <div className="text-center lg:text-left fade-up">
            <span className="inline-flex items-center gap-2 bg-white/80 backdrop-blur text-amber-900 text-xs sm:text-sm px-4 py-2 rounded-full shadow-sm mb-5">
              <Sparkles className="w-4 h-4" /> New collection is live
            </span>

            <h1 className="prata-regular text-4xl sm:text-5xl lg:text-6xl leading-tight text-gray-900">
              Custom made to fit
              <span className="block text-amber-900">your emotions.</span>
            </h1>

            <p className="mt-5 text-gray-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
              Fashion, home decor and thoughtful gifts, picked with care and
              delivered to your door. Find something that feels like you.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <Link
                to="/collection"
                className="group inline-flex items-center gap-2 bg-amber-900 text-white px-8 py-3.5 rounded-full text-sm sm:text-base font-medium no-underline shadow-lg shadow-amber-900/20 hover:bg-amber-800 transition-colors"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border-2 border-amber-900 text-amber-900 px-8 py-3.5 rounded-full text-sm sm:text-base font-medium no-underline hover:bg-amber-900 hover:text-white transition-colors"
              >
                Our Story
              </Link>
            </div>
          </div>

          {/* collage */}
          <div className="relative fade-up" style={{ animationDelay: "150ms" }}>
            {heroProducts.length === 3 ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-md sm:max-w-lg mx-auto">
                <Link
                  to={`/product/${heroProducts[0]._id}`}
                  className="row-span-2 overflow-hidden rounded-t-full rounded-b-3xl shadow-xl"
                >
                  <img
                    src={getImage(heroProducts[0])}
                    alt={heroProducts[0].name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </Link>
                <Link
                  to={`/product/${heroProducts[1]._id}`}
                  className="overflow-hidden rounded-3xl shadow-xl aspect-square"
                >
                  <img
                    src={getImage(heroProducts[1])}
                    alt={heroProducts[1].name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </Link>
                <Link
                  to={`/product/${heroProducts[2]._id}`}
                  className="overflow-hidden rounded-3xl shadow-xl aspect-square"
                >
                  <img
                    src={getImage(heroProducts[2])}
                    alt={heroProducts[2].name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </Link>
              </div>
            ) : (
              <div className="max-w-sm mx-auto aspect-square rounded-full bg-gradient-to-br from-green-200 via-white to-amber-100 flex items-center justify-center shadow-inner">
                <span className="prata-regular text-6xl text-amber-900">
                  NK
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES ================= */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-14">
          <SectionHeading
            eyebrow="Browse"
            title="Shop by Category"
            linkText="All products"
            linkTo="/collection"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((cat, i) => (
              <Link
                key={cat.name}
                to="/collection"
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl no-underline fade-up bg-green-200"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {cat.img && (
                  <img
                    src={cat.img}
                    alt={cat.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 flex items-end justify-between">
                  <h3 className="prata-regular text-lg sm:text-2xl text-white">
                    {cat.name}
                  </h3>
                  <span className="w-9 h-9 rounded-full bg-white/90 text-amber-900 flex items-center justify-center group-hover:bg-amber-900 group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ================= BEST SELLERS ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-14">
        <SectionHeading
          eyebrow={bestSellers.length ? "Most loved" : "Just in"}
          title={bestSellers.length ? "Best Sellers" : "Latest Products"}
          linkText="View all"
          linkTo="/collection"
        />

        {loadingProducts && slowLoad && (
          <div className="mb-6 flex items-start gap-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl px-4 py-3 text-sm">
            <span className="mt-0.5 w-4 h-4 shrink-0 rounded-full border-2 border-amber-900 border-t-transparent animate-spin" />
            <p>
              Server is waking up (free hosting). This can take up to a minute
              on the first visit, please wait...
            </p>
          </div>
        )}

        {loadingProducts && <SkeletonGrid count={4} />}

        {productsError && (
          <p className="text-red-600 bg-red-50 rounded-xl px-4 py-3">
            {productsError}
          </p>
        )}

        {!loadingProducts && !productsError && bestToShow.length === 0 && (
          <p className="text-gray-600">
            No products yet. Please check back soon.
          </p>
        )}

        {!loadingProducts && !productsError && bestToShow.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
            {bestToShow.map((product, i) => (
              <ProductCard
                key={product._id || product.id}
                product={product}
                index={i}
                badge={bestSellers.length ? "Best Seller" : undefined}
              />
            ))}
          </div>
        )}
      </section>

      {/* ================= PROMO BANNER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-10">
        <div className="relative overflow-hidden rounded-3xl bg-amber-900 px-6 sm:px-14 py-12 sm:py-16 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-amber-800/60" />
          <div className="absolute -left-10 -bottom-20 w-56 h-56 rounded-full bg-amber-800/40" />

          <div className="relative max-w-xl">
            <p className="text-amber-200 text-xs sm:text-sm tracking-[0.25em] uppercase mb-3">
              Made for you
            </p>
            <h2 className="prata-regular text-3xl sm:text-4xl text-white leading-snug">
              Can't find what you're looking for? Let's make it yours.
            </h2>
          </div>

          <Link
            to="/contact"
            className="relative inline-flex items-center gap-2 bg-white text-amber-900 px-8 py-3.5 rounded-full font-medium no-underline hover:bg-green-100 transition-colors shrink-0"
          >
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ================= NEW ARRIVALS ================= */}
      {newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-14">
          <SectionHeading
            eyebrow="Fresh drops"
            title="New Arrivals"
            linkText="Shop all"
            linkTo="/collection"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
            {newArrivals.map((product, i) => (
              <ProductCard
                key={product._id || product.id}
                product={product}
                index={i}
                badge="New"
              />
            ))}
          </div>
        </section>
      )}

      {/* ================= FEATURES ================= */}
      <section className="bg-white/60 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
          {[
            {
              icon: Heart,
              title: "Handmade with Love",
              text: "Each piece is crafted with care and attention to detail.",
            },
            {
              icon: BadgeCheck,
              title: "Quality Guaranteed",
              text: "Premium materials and craftsmanship in every product.",
            },
            {
              icon: Sparkles,
              title: "Custom Orders",
              text: "Personalize your items to match your emotions.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex sm:flex-col items-center sm:text-center gap-4 sm:gap-3"
            >
              <span className="w-14 h-14 shrink-0 rounded-full bg-green-200 text-amber-900 flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
                <p className="text-sm text-gray-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

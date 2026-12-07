"use client";

import { ReactNode } from "react";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import SearchModal from "@/components/global/SearchModal";
import CartDrawer from "@/components/cart/CartDrawer";
import { SearchProvider, useSearchContext } from "@/context/SearchContext";
import { CartProvider } from "@/context/CartContext";

function ShellContent({ children }: { children: ReactNode }) {
  const {
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    categories,
    setActiveCategory,
  } = useSearchContext();

  return (
    <>
      <Header onOpenSearch={() => setSearchOpen(true)} />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categories={categories}
        onSelectCategory={(cat) => setActiveCategory(cat)}
      />

      {children}

      <Footer />
      <CartDrawer />
    </>
  );
}

export default function LayoutShell({ children }: { children: ReactNode }) {
  return (
    <SearchProvider>
      <CartProvider>
        <ShellContent>{children}</ShellContent>
      </CartProvider>
    </SearchProvider>
  );
}


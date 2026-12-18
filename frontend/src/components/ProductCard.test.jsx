import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductCard from "./ProductCard";

const sampleProduct = {
  id: 7,
  name: "Wireless Headphones",
  category: "Electronics",
  price: 3499,
  description: "Comfortable sound for every day.",
  imageUrl: "https://example.com/headphones.jpg",
  stock: 12,
};

describe("ProductCard", () => {
  it("renders the product name", () => {
    render(<ProductCard product={sampleProduct} onAdd={vi.fn()} />);
    expect(screen.getByRole("heading", { name: "Wireless Headphones" })).toBeInTheDocument();
  });

  it("renders the product price", () => {
    render(<ProductCard product={sampleProduct} onAdd={vi.fn()} />);
    expect(screen.getByText("Rs. 3,499")).toBeInTheDocument();
  });

  it("calls the add-to-cart handler with the product id", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<ProductCard product={sampleProduct} onAdd={onAdd} />);
    await user.click(screen.getByRole("button", { name: "Add Wireless Headphones to cart" }));
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith(7);
  });
});

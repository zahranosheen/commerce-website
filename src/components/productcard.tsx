import { Product } from "@/types";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover mb-2" />
      <h2 className="font-bold text-lg">{product.name}</h2>
      <p>${product.price.toFixed(2)}</p>
    </div>
  );
};

export default ProductCard;

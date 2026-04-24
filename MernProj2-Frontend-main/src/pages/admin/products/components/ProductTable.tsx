import { Delete, Edit } from "lucide-react";
import { IProduct } from "../../../../store/adminProductSlice";
import { useCallback, useState } from "react";
import Modal from "./Modal";

const ProductTable = ({ products }: { products: IProduct[] }) => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProducts = products?.filter(
    (product) =>
      product?.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product?.id.includes(searchTerm)
  );

  const handleModelOpen = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleModelClose = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {/* Search and Add Product Button */}
      <div className="relative text-gray-500 focus-within:text-gray-900 mb-4 flex justify-between items-center">
        <input
          type="text"
          id="default-search"
          className="block w-80 h-11 pr-5 pl-12 py-2.5 text-base font-normal shadow-xs text-gray-900 bg-transparent border border-gray-300 rounded-full placeholder-gray-400 focus:outline-none"
          placeholder="Search by product name or ID"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          onClick={handleModelOpen}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Add Product
        </button>
      </div>

      {/* Product Table */}
      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 text-center">No products found.</p>
      ) : (
        <table className="min-w-full rounded-xl overflow-hidden">
          <thead>
            <tr className="bg-gray-100">
              {[
                "Product Image",
                "Product Id",
                "Product Name",
                "Product Price",
                "Discount",
                "Actions",
              ].map((header, index) => (
                <th
                  key={index}
                  className={`p-5 text-left text-sm font-semibold text-gray-900 capitalize ${
                    index === 0
                      ? "rounded-tl-xl"
                      : index === 5
                      ? "rounded-tr-xl"
                      : ""
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50 transition-all">
                <td className="p-5">
                  <img
                    src={`http://localhost:3001/uploads/${product.productImageUrl}`}
                    alt={product.productName}
                    className="h-24 w-28 rounded-md border object-cover object-center"
                  />
                </td>
                <td className="p-5 text-sm text-gray-900">{product.id}</td>
                <td className="p-5 text-sm text-gray-900">
                  {product.productName}
                </td>
                <td className="p-5 text-sm text-gray-900">
                  Rs {product.productPrice}
                </td>
                <td className="p-5 text-sm text-gray-900">
                  {product.discount}%
                </td>
                <td className="p-5">
                  <div className="flex items-center gap-3">
                    <button
                      className="p-2 rounded-full hover:bg-blue-100"
                      onClick={() => {
                        // handle edit logic here
                      }}
                    >
                      <Edit className="text-blue-500 w-5 h-5" />
                    </button>
                    <button
                      className="p-2 rounded-full hover:bg-red-100"
                      onClick={() => {
                        // handle delete logic here
                      }}
                    >
                      <Delete className="text-red-500 w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal */}
      {isModalOpen && <Modal onClose={handleModelClose} />}
    </div>
  );
};

export default ProductTable;

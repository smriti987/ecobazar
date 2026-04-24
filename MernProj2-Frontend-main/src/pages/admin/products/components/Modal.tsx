import { ArrowRight, X } from "lucide-react";
import { useState, useEffect, ChangeEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { addProducts } from "../../../../store/adminProductSlice";
import {
  fetchCategory,
} from "../../../../store/adminCategorySlice";
import { resetStatus } from "../../../../store/adminProductSlice";
import { Status } from "../../../../globals/types/type";
import { toast } from "react-toastify";

interface IProduct {
  productName: string;
  productPrice: number;
  productTotalStock: number;
  productDescription: string;
  discount: number;
  productImage: File | string;
  categoryId: string;
}

const Modal = ({ onClose }: { onClose: () => void }) => {
  const dispatch = useAppDispatch();
  const { products, status } = useAppSelector((store) => store.adminProducts);
  const { items } = useAppSelector((store) => store.category);

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<IProduct>({
    productName: "",
    productPrice: 0,
    productTotalStock: 0,
    productDescription: "",
    discount: 0,
    productImage: "",
    categoryId: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (
      name === "productImage" &&
      e.target instanceof HTMLInputElement &&
      e.target.files
    ) {
      setData({ ...data, productImage: e.target.files[0] });
    } else {
      setData({ ...data, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await dispatch(addProducts(data));
    } catch (error) {
      toast.error("Error adding product.");
    }
    };

  useEffect(() => {
      dispatch(fetchCategory());
  
  }, []);

  useEffect(() => {
    if (status === Status.SUCCESS) {
      setLoading(false);
      toast.success("Product added successfully!");
      dispatch(resetStatus());
      onClose();
    }
  }, [products]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" />
      <div className="relative w-full max-w-md p-6 bg-white dark:bg-gray-800 rounded-lg shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Add Product
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <X />
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {[
            {
              label: "Product Name",
              name: "productName",
              type: "text",
              placeholder: "Enter product name",
            },
            {
              label: "Product Price",
              name: "productPrice",
              type: "number",
              placeholder: "Enter product price",
            },
            {
              label: "Product Total Stock",
              name: "productTotalStock",
              type: "number",
              placeholder: "Enter stock",
            },
            {
              label: "Discount",
              name: "discount",
              type: "number",
              placeholder: "Enter discount",
            },
          ].map(({ label, name, type, placeholder }) => (
            <div key={name}>
              <label
                htmlFor={name}
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                {label}
              </label>
              <input
                id={name}
                name={name}
                type={type}
                onChange={handleChange}
                className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200"
                placeholder={placeholder}
                required
              />
            </div>
          ))}

          <div>
            <label
              htmlFor="productDescription"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Product Description
            </label>
            <textarea
              name="productDescription"
              id="productDescription"
              onChange={handleChange}
              className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200"
              placeholder="Enter description"
              required
            />
          </div>

          <div>
            <label
              htmlFor="categoryId"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Category
            </label>
            <select
              name="categoryId"
              id="categoryId"
              onChange={handleChange}
              className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200"
              required
            >
              <option value="">Select a category</option>
              {items.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.categoryName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="productImage"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Product Image
            </label>
            <input
              name="productImage"
              type="file"
              id="productImage"
              accept="image/png, image/jpeg, image/jpg"
              onChange={handleChange}
              className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200"
              required
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`flex items-center justify-center px-4 py-2 text-sm font-medium text-white rounded-md bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 dark:from-indigo-500 dark:to-violet-500 dark:hover:from-indigo-600 dark:hover:to-violet-600 ${
                loading ? "opacity-60 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Adding..." : "Add"}
              {!loading && <ArrowRight className="size-4 ml-2" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;

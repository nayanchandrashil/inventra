import { useEffect, useState } from "react";
import { useAccountStore } from "@/store/AccountStore";
import { useCategoryStore } from "@/store/CategroyStore"; // স্টোরটি ইম্পোর্ট করা হলো
import { Plus, Edit, Trash2, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CategoryPage() {
  const { staff } = useAccountStore();
  const { categories, isLoading, fetchCategories, addCategory, editCategory, removeCategory } = useCategoryStore();

  const isAdmin = staff?.role === "admin";

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const openModal = (category?: { id: number; name: string }) => {
    if (category) {
      setEditingId(category.id);
      setName(category.name);
    } else {
      setEditingId(null);
      setName("");
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setName("");
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    try {
      if (editingId) {
        await editCategory(editingId, { name });
      } else {
        await addCategory({ name });
      }
      closeModal();
    } catch (error) {
      console.error("Failed to save category", error);
      alert("Something went wrong! Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await removeCategory(id);
      } catch (error) {
        console.error("Failed to delete", error);
        alert("Failed to delete category.");
      }
    }
  };

  return (
    <div className="space-y-4 relative">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">Categories Overview</h2>

        {isAdmin && (
          <Button
            onClick={() => openModal()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-all"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Category
          </Button>
        )}
      </div>

      <div className="p-6 bg-white border rounded-xl shadow-sm relative min-h-[200px]">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-white/50">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="pb-3 font-medium px-4">ID</th>
                  <th className="pb-3 font-medium px-4">Category Name</th>
                  {isAdmin && <th className="pb-3 font-medium text-right px-4">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {categories.length === 0 ? (
                  <tr>
                    <td colSpan={isAdmin ? 3 : 2} className="text-center py-6 text-slate-500">
                      No categories found. Create one!
                    </td>
                  </tr>
                ) : (
                  categories.map((category) => (
                    <tr key={category.id} className="border-b last:border-0 hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-4 font-medium text-slate-500 text-sm">#{category.id}</td>
                      <td className="py-4 px-4 font-medium text-slate-900 text-sm">{category.name}</td>

                      {isAdmin && (
                        <td className="py-4 px-4 flex justify-end gap-2">
                          <Button
                            onClick={() => openModal(category)}
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 hover:bg-slate-100"
                          >
                            <Edit className="h-4 w-4 text-slate-600" />
                          </Button>
                          <Button
                            onClick={() => handleDelete(category.id)}
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 border-red-200 hover:bg-red-50 hover:border-red-300"
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isModalOpen && isAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">{editingId ? "Edit Category" : "Add New Category"}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Electronics"
                  className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 mt-6">
                <Button type="button" variant="outline" onClick={closeModal}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                  {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  {editingId ? "Update" : "Save"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import { getCategories } from "./actions";
import CategoriesClientPage from "./client-page";

export default async function CategoriesPage() {
  const result = await getCategories();
  const categories = result.success ? result.data : [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
      </div>
      <CategoriesClientPage initialCategories={categories || []} />
    </div>
  );
}

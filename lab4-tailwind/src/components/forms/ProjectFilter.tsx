import type { Category, SortField, SortOrder } from "../../types/project";

interface ProjectFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: Category | "all";
  onCategoryChange: (value: Category | "all") => void;
  sortField: SortField;
  onSortFieldChange: (value: SortField) => void;
  sortOrder: SortOrder;
  onSortOrderChange: (value: SortOrder) => void;
  resultCount: number;
  totalCount: number;
}

const categories: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "Tümü" },
  { value: "frontend", label: "Frontend" },
  { value: "fullstack", label: "Full Stack" },
  { value: "backend", label: "Backend" },
];

export default function ProjectFilter({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sortField,
  onSortFieldChange,
  sortOrder,
  onSortOrderChange,
  resultCount,
  totalCount,
}: ProjectFilterProps) {
  return (
    <div className="space-y-4 mb-8 bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
      {/* Arama */}
      <div className="relative">
        <input
          type="text"
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Proje ara (başlık, açıklama, teknoloji)..."
          className="w-full border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 pl-10 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          aria-label="Proje ara"
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          &#128269;
        </span>
      </div>

      {/* Kategori + Siralama */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        {/* Kategori butonlari */}
        <div className="flex gap-2 flex-wrap" role="group" aria-label="Kategori filtresi">
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => onCategoryChange(cat.value)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                category === cat.value
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                  : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700"
              }`}
              aria-pressed={category === cat.value}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Siralama */}
        <div className="flex gap-2 items-center">
          <select
            value={sortField}
            onChange={e => onSortFieldChange(e.target.value as SortField)}
            className="border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-1.5 text-sm dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-4 focus:ring-blue-500/20"
            aria-label="Sıralama alanı"
          >
            <option value="year">Yıl</option>
            <option value="title">Başlık</option>
          </select>
          <button
            onClick={() => onSortOrderChange(sortOrder === "asc" ? "desc" : "asc")}
            className="border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white font-medium transition-colors"
            aria-label={`Sıralama yönü: ${sortOrder === "asc" ? "artan" : "azalan"}`}
          >
            {sortOrder === "asc" ? "\u2191 Artan" : "\u2193 Azalan"}
          </button>
        </div>
      </div>

      {/* Sonuc sayisi */}
      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
        {resultCount} / {totalCount} proje gösteriliyor
      </p>
    </div>
  );
}

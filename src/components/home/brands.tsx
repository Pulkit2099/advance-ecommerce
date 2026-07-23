import { db } from "@/lib/prisma";

export async function Brands() {
  const brands = await db.brand.findMany({ take: 8, orderBy: { name: "asc" } });

  if (brands.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6 text-center">Popular Brands</h2>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-6 items-center justify-items-center">
        {brands.map((brand) => (
          <div key={brand.id} className="flex items-center justify-center p-4 opacity-60 hover:opacity-100 transition-opacity">
            {brand.logo ? (
              <img src={brand.logo} alt={brand.name} className="max-h-12 w-auto" />
            ) : (
              <span className="font-semibold text-lg">{brand.name}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

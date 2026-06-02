const categories = [
  "Vaccination",
  "Surgery",
  "Dental Care",
  "Emergency",
  "Checkup",
];

const CategoryFilter = () => {
  return (
    <aside className="lg:w-72">
      <div className="bg-white rounded-2xl shadow-md p-5 sticky top-24">
        <h3 className="font-bold text-xl mb-4">
          Select Category
        </h3>

        <div className="space-y-3">
          <label className="flex gap-3 cursor-pointer">
            <input type="checkbox" />
            All
          </label>

          {categories.map((category) => (
            <label
              key={category}
              className="flex gap-3 cursor-pointer"
            >
              <input type="checkbox" />
              {category}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default CategoryFilter;
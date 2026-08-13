export default function SideBar({ categories, active, onSelect }) {
  return (
    <aside className="  w-48">
      <p className=" mb-4">Category</p>
      <ul className="flex flex-col gap-2 pb-2 ">
        {categories.map((cat) => (
          <li key={cat}>
            <button
              onClick={() => onSelect(cat)}
              className={`whitespace-nowrap text-left w-full px-3 py-2 text-sm transition-colors ${
                active === cat ? 'bg-ink text-parchment-50' : 'text-black hover:bg-gray-500 border-white  rounded'
              }`}
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}

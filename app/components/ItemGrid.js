
import LevelItem from "./LevelItem";

export default function ItemGrid({ items, isSuperTroop = false }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <LevelItem
          key={item.name}
          item={item}
          isSuperTroop={isSuperTroop}
        />
      ))}
    </div>
  );
}

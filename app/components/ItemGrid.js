import LevelItem from "./LevelItem";

export default function ItemGrid({
  items,
  isSuperTroop = false,
  troopLevels,
  superTroopBaseMap,
  townHallLevel,
  builderHallLevel,
}) {
  if (!items?.length) return null;

  return (
    <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-8">
      {items.map((item) => (
        <div key={item.name} className="min-w-0">
          <LevelItem
            item={item}
            isSuperTroop={isSuperTroop}
            troopLevels={troopLevels}
            superTroopBaseMap={superTroopBaseMap}
            townHallLevel={townHallLevel}
            builderHallLevel={builderHallLevel}
          />
        </div>
      ))}
    </div>
  );
}

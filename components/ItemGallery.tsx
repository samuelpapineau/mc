"use client";
import { useState } from "react";
import { items, type Item } from "@/lib/enchantData";

function ItemImage({ item }: { item: Item }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="item__icon" aria-hidden="true">{item.icon}</span>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/items/${item.id}.png`} alt="" width="56" height="56" className="item__img" onError={() => setFailed(true)} />;
}

interface Props {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function ItemGallery({ selectedId, onSelect }: Props) {
  return (
    <div className="gallery" role="radiogroup" aria-label="Choose an item">
      {items.map((item) => (
        <button key={item.id} type="button" role="radio" aria-checked={selectedId === item.id}
          className={`item ${selectedId === item.id ? "item--active" : ""}`} onClick={() => onSelect(item.id)}>
          <ItemImage item={item} />
          <span className="item__name">{item.name}</span>
        </button>
      ))}
    </div>
  );
}

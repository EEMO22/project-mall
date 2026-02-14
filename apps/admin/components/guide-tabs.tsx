"use client";

import { useMemo, useState } from "react";
import { ItemCardExample, Tabs, snippetRegistry } from "@project-mall/ui";

interface GuideItem {
  key: keyof typeof snippetRegistry;
  title: string;
  sample: React.ReactNode;
}

const guideItems: GuideItem[] = [
  {
    key: "item-card-example",
    title: "ItemCard",
    sample: <ItemCardExample />
  },
  {
    key: "tabs-example",
    title: "Tabs",
    sample: <div className="text-sm text-slate-700">코드 탭에서 Tabs 사용 예시를 확인할 수 있습니다.</div>
  }
];

export function GuideTabs() {
  const [activeItem, setActiveItem] = useState<GuideItem>(guideItems[0]!);
  const [innerTab, setInnerTab] = useState("sample");

  const options = useMemo(
    () => [
      {
        value: "sample",
        label: "샘플",
        content: <div className="rounded-xl border border-slate-200 bg-white p-4">{activeItem.sample}</div>
      },
      {
        value: "code",
        label: "코드",
        content: (
          <pre className="max-h-[520px] overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-4 text-xs text-slate-100">
            <code>{snippetRegistry[activeItem.key]}</code>
          </pre>
        )
      }
    ],
    [activeItem]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {guideItems.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`rounded-md px-3 py-2 text-sm ${
              activeItem.key === item.key
                ? "bg-slate-900 text-white"
                : "border border-slate-300 bg-white text-slate-700"
            }`}
            onClick={() => {
              setActiveItem(item);
              setInnerTab("sample");
            }}
          >
            {item.title}
          </button>
        ))}
      </div>
      <Tabs value={innerTab} onValueChange={setInnerTab} options={options} />
    </div>
  );
}

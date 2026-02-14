import { Tabs } from "../components/tabs";
import { useState } from "react";

export function TabsExample() {
  const [value, setValue] = useState("sample");

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      options={[
        { value: "sample", label: "샘플", content: <div className="text-sm text-slate-700">샘플 탭</div> },
        { value: "code", label: "코드", content: <pre className="text-xs">코드 블록</pre> }
      ]}
    />
  );
}

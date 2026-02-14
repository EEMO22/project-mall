"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "../cn";
import type { ReactNode } from "react";

export interface TabsOption {
  value: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  value: string;
  onValueChange: (value: string) => void;
  options: TabsOption[];
}

export function Tabs({ value, onValueChange, options }: TabsProps) {
  return (
    <TabsPrimitive.Root value={value} onValueChange={onValueChange}>
      <TabsPrimitive.List className="flex gap-2 border-b border-slate-200 pb-2">
        {options.map((option) => (
          <TabsPrimitive.Trigger
            key={option.value}
            value={option.value}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition",
              value === option.value
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            )}
          >
            {option.label}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      {options.map((option) => (
        <TabsPrimitive.Content key={option.value} value={option.value} className="pt-4">
          {option.content}
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  );
}

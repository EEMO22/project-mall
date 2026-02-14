import { GuideTabs } from "@/components/guide-tabs";

export default function GuidePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">컴포넌트 가이드</h1>
      <p className="text-sm text-slate-600">실제 예제 소스 기준으로 샘플/코드 탭을 제공합니다.</p>
      <GuideTabs />
    </section>
  );
}

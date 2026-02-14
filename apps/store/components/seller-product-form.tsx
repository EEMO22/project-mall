"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createProductAction } from "@/app/seller/actions";
import { TiptapEditor } from "@/components/tiptap-editor";

const schema = z.object({
  title: z.string().min(2, "상품명을 2자 이상 입력해주세요."),
  priceKrw: z.coerce.number().int().positive("가격은 1원 이상이어야 합니다."),
  stock: z.coerce.number().int().nonnegative("재고는 0 이상이어야 합니다."),
  imageUrl: z.string().url("올바른 이미지 URL을 입력해주세요."),
  descriptionHtml: z.string().min(10, "상세 설명을 10자 이상 입력해주세요.")
});

type FormValues = z.infer<typeof schema>;

export function SellerProductForm() {
  const router = useRouter();
  const [descriptionHtml, setDescriptionHtml] = useState("<p>상품의 제작 과정과 특징을 적어주세요.</p>");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      priceKrw: 10000,
      stock: 10,
      imageUrl: "https://placehold.co/800x600?text=Product+Image",
      descriptionHtml
    }
  });

  return (
    <form
      onSubmit={handleSubmit(async (values) => {
        const formData = new FormData();
        formData.set("title", values.title);
        formData.set("priceKrw", String(values.priceKrw));
        formData.set("stock", String(values.stock));
        formData.set("imageUrl", values.imageUrl);
        formData.set("descriptionHtml", descriptionHtml);

        await createProductAction(formData);
        router.push("/seller");
      })}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="space-y-1">
        <label className="text-sm font-medium" htmlFor="title">
          상품명
        </label>
        <input
          id="title"
          {...register("title")}
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-cyan-300"
        />
        {errors.title ? <p className="text-xs text-rose-600">{errors.title.message}</p> : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label className="text-sm font-medium" htmlFor="priceKrw">
            가격 (KRW)
          </label>
          <input
            id="priceKrw"
            type="number"
            {...register("priceKrw")}
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-cyan-300"
          />
          {errors.priceKrw ? <p className="text-xs text-rose-600">{errors.priceKrw.message}</p> : null}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium" htmlFor="stock">
            재고 수량
          </label>
          <input
            id="stock"
            type="number"
            {...register("stock")}
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-cyan-300"
          />
          {errors.stock ? <p className="text-xs text-rose-600">{errors.stock.message}</p> : null}
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium" htmlFor="imageUrl">
          대표 이미지 URL
        </label>
        <input
          id="imageUrl"
          {...register("imageUrl")}
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-cyan-300"
        />
        {errors.imageUrl ? <p className="text-xs text-rose-600">{errors.imageUrl.message}</p> : null}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">상세 설명</label>
        <TiptapEditor value={descriptionHtml} onChange={setDescriptionHtml} />
        <input type="hidden" {...register("descriptionHtml")} value={descriptionHtml} />
        {errors.descriptionHtml ? <p className="text-xs text-rose-600">{errors.descriptionHtml.message}</p> : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-md border border-cyan-700 bg-cyan-700 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-800 disabled:opacity-60"
      >
        {isSubmitting ? "저장 중..." : "임시저장"}
      </button>
    </form>
  );
}

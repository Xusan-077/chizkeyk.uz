"use client";

import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type { CartItem, OrderCustomer } from "@/types";
import type { Dictionary } from "@/i18n/dictionaries/uz";
import { useI18n } from "@/i18n/client";
import { buildOrderMessage, cartTotal, formatPrice, openTelegram, resolveCartItem, telegramLink } from "@/lib/format";
import { UZ_PHONE_REGEX, formatUzPhone } from "@/lib/phone";
import { btn, cn } from "@/lib/cn";
import { Field, inputClass } from "@/components/ui/Field";
import { TelegramIcon } from "@/components/ui/Icons";

const TIME_SLOTS = Array.from({ length: 13 }, (_, i) => `${10 + i}:00–${11 + i}:00`);

const makeSchema = (v: Dictionary["validation"]) =>
  yup.object({
    name: yup.string().trim().min(2, v.name).required(v.name),
    phone: yup.string().matches(UZ_PHONE_REGEX, v.phoneInvalid).required(v.phoneRequired),
    deliveryType: yup.mixed<OrderCustomer["deliveryType"]>().oneOf(["delivery", "pickup"]).required(),
    address: yup.string().when("deliveryType", {
      is: "delivery",
      then: (s) => s.trim().min(5, v.addressShort).required(v.address),
      otherwise: (s) => s.optional(),
    }),
    time: yup.string().required(v.time),
    comment: yup.string().max(300, v.tooLong).optional(),
  });

type FormValues = yup.InferType<ReturnType<typeof makeSchema>>;

interface Props {
  items: CartItem[];
  onSuccess: (telegramUrl: string) => void;
}

export function CheckoutForm({ items, onSuccess }: Props) {
  const { locale, t } = useI18n();
  const total = cartTotal(items);
  const schema = useMemo(() => makeSchema(t.validation), [t]);
  const timeOptions = [t.checkout.asap, ...TIME_SLOTS];

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: { name: "", phone: "+998 ", deliveryType: "delivery", address: "", time: t.checkout.asap, comment: "" },
  });

  const deliveryType = useWatch({ control, name: "deliveryType" });
  const phoneReg = register("phone");

  const onSubmit = (values: FormValues) => {
    const message = buildOrderMessage(
      {
        locale,
        items: items.map((i) => resolveCartItem(i, locale)),
        total,
        customer: {
          name: values.name,
          phone: values.phone,
          deliveryType: values.deliveryType,
          address: values.deliveryType === "delivery" ? values.address : undefined,
          time: values.time,
          comment: values.comment,
        },
      },
      t.telegram,
    );
    const url = telegramLink(message);
    openTelegram(url);
    onSuccess(url);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <Field label={t.checkout.name} error={errors.name?.message} htmlFor="co-name">
        <input id="co-name" autoComplete="name" placeholder={t.checkout.namePlaceholder} className={inputClass(!!errors.name)} {...register("name")} />
      </Field>

      <Field label={t.checkout.phone} error={errors.phone?.message} htmlFor="co-phone">
        <input
          id="co-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className={inputClass(!!errors.phone)}
          {...phoneReg}
          onChange={(e) => {
            e.target.value = formatUzPhone(e.target.value);
            void phoneReg.onChange(e);
          }}
        />
      </Field>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold">{t.checkout.method}</legend>
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-cream-deep p-1">
          {(["delivery", "pickup"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={deliveryType === v}
              onClick={() => setValue("deliveryType", v, { shouldValidate: true })}
              className={cn(
                "rounded-xl px-3 py-2.5 text-sm font-semibold transition",
                deliveryType === v ? "bg-white text-choco" : "text-choco-soft",
              )}
            >
              {t.checkout[v]}
            </button>
          ))}
        </div>
      </fieldset>

      {deliveryType === "delivery" && (
        <Field label={t.checkout.address} error={errors.address?.message} htmlFor="co-address">
          <input
            id="co-address"
            autoComplete="street-address"
            placeholder={t.checkout.addressPlaceholder}
            className={inputClass(!!errors.address)}
            {...register("address")}
          />
        </Field>
      )}

      <Field label={t.checkout.time} error={errors.time?.message} htmlFor="co-time">
        <select id="co-time" className={inputClass(!!errors.time)} {...register("time")}>
          {timeOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t.checkout.comment} error={errors.comment?.message} htmlFor="co-comment">
        <textarea
          id="co-comment"
          rows={2}
          placeholder={t.checkout.commentPlaceholder}
          className={cn(inputClass(!!errors.comment), "h-auto py-3")}
          {...register("comment")}
        />
      </Field>

      <div className="mt-2 flex items-center justify-between border-t border-choco/10 pt-4">
        <span className="text-choco-soft">{t.cart.total}</span>
        <span className="font-display text-2xl font-semibold whitespace-nowrap">{formatPrice(total, locale)}</span>
      </div>

      <button type="submit" disabled={isSubmitting} className={cn(btn.base, btn.telegram, btn.lg, "w-full")}>
        <TelegramIcon className="size-5" /> {t.checkout.submit}
      </button>
      <p className="text-center text-xs text-choco-soft">{t.checkout.note}</p>
    </form>
  );
}

"use client";

/* eslint-disable @next/next/no-img-element -- blob: previews can't go through next/image */

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { AnimatePresence, m } from "framer-motion";
import type { DeliveryType } from "@/types";
import type { Dictionary } from "@/i18n/dictionaries/uz";
import { useI18n } from "@/i18n/client";
import { fmt, type Locale } from "@/i18n/config";
import { buildCustomCakeMessage, formatWeight, openTelegram, telegramLink } from "@/lib/format";
import { UZ_PHONE_REGEX, formatUzPhone } from "@/lib/phone";
import { isoDateFromToday } from "@/lib/date";
import { btn, cn } from "@/lib/cn";
import { Field, inputClass } from "@/components/ui/Field";
import { CheckIcon, CloseIcon, TelegramIcon, UploadIcon } from "@/components/ui/Icons";

const cakeWeights = (locale: Locale, more: string) => [
  ...[1, 1.5, 2, 2.5, 3, 4].map((amount) => formatWeight({ amount, unit: "kg" }, locale)),
  more,
];

const MAX_PHOTO_MB = 8;

const makeSchema = (v: Dictionary["validation"]) =>
  yup.object({
    name: yup.string().trim().min(2, v.name).required(v.name),
    phone: yup.string().matches(UZ_PHONE_REGEX, v.phoneInvalid).required(v.phoneRequired),
    date: yup
      .string()
      .required(v.date)
      .test("min-tomorrow", v.dateMin, (val) => !!val && val >= isoDateFromToday(1)),
    weight: yup.string().required(v.weight),
    flavor: yup.string().required(v.flavor),
    designNote: yup.string().max(600, v.tooLong).optional(),
    deliveryType: yup.mixed<DeliveryType>().oneOf(["delivery", "pickup"]).required(),
    address: yup.string().when("deliveryType", {
      is: "delivery",
      then: (s) => s.trim().min(5, v.addressShort).required(v.address),
      otherwise: (s) => s.optional(),
    }),
  });

type FormValues = yup.InferType<ReturnType<typeof makeSchema>>;

export function CustomCakeForm() {
  const { locale, t } = useI18n();
  const c = t.cake;
  const schema = useMemo(() => makeSchema(t.validation), [t]);
  const weights = cakeWeights(locale, c.weightMore);
  const [photo, setPhoto] = useState<{ url: string; name: string } | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      phone: "+998 ",
      date: "",
      weight: weights[1],
      flavor: c.flavors[0],
      designNote: "",
      deliveryType: "pickup",
      address: "",
    },
  });

  const deliveryType = useWatch({ control, name: "deliveryType" });
  const phoneReg = register("phone");

  // Free the object URL when replaced/unmounted.
  useEffect(() => () => {
    if (photo) URL.revokeObjectURL(photo.url);
  }, [photo]);

  const onFile = (file?: File) => {
    setPhotoError(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) return setPhotoError(t.validation.imageOnly);
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) return setPhotoError(fmt(t.validation.imageSize, { mb: MAX_PHOTO_MB }));
    setPhoto({ url: URL.createObjectURL(file), name: file.name });
  };

  const removePhoto = () => {
    setPhoto(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const onSubmit = (v: FormValues) => {
    const message = buildCustomCakeMessage(
      {
      locale,
      name: v.name,
      phone: v.phone,
      date: v.date,
      weight: v.weight,
      flavor: v.flavor,
      designNote: v.designNote,
      deliveryType: v.deliveryType,
      address: v.deliveryType === "delivery" ? v.address : undefined,
      hasReferencePhoto: !!photo,
      },
      t.telegram,
    );
    const url = telegramLink(message);
    openTelegram(url);
    setSentUrl(url);
  };

  if (sentUrl) {
    return (
      <m.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-4 py-10 text-center">
        <div className="grid size-20 place-items-center rounded-full bg-berry text-white">
          <CheckIcon className="size-10" />
        </div>
        <h2 className="text-3xl font-semibold">{c.successTitle}</h2>
        <p className="max-w-sm text-choco-soft">
          {c.successText}
          {photo && <b className="mt-2 block text-choco">{c.successPhoto}</b>}
        </p>
        <a href={sentUrl} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.telegram, btn.lg)}>
          <TelegramIcon className="size-5" /> {t.common.openTelegram}
        </a>
        <button
          type="button"
          onClick={() => {
            setSentUrl(null);
            removePhoto();
            reset();
          }}
          className="text-sm font-semibold text-choco-soft underline-offset-4 hover:underline"
        >
          {c.newRequest}
        </button>
      </m.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label={c.name} htmlFor="cc-name" error={errors.name?.message}>
        <input id="cc-name" autoComplete="name" placeholder={c.namePlaceholder} className={inputClass(!!errors.name)} {...register("name")} />
      </Field>

      <Field label={t.checkout.phone} htmlFor="cc-phone" error={errors.phone?.message}>
        <input
          id="cc-phone"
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

      <Field label={c.date} htmlFor="cc-date" error={errors.date?.message} hint={c.dateHint}>
        <input
          id="cc-date"
          type="date"
          className={inputClass(!!errors.date)}
          {...register("date")}
          onFocus={(e) => {
            e.currentTarget.min = isoDateFromToday(1);
          }}
        />
      </Field>

      <Field label={c.weight} htmlFor="cc-weight" error={errors.weight?.message}>
        <select id="cc-weight" className={inputClass(!!errors.weight)} {...register("weight")}>
          {weights.map((w) => (
            <option key={w}>{w}</option>
          ))}
        </select>
      </Field>

      <Field label={c.flavor} htmlFor="cc-flavor" error={errors.flavor?.message} className="sm:col-span-2">
        <select id="cc-flavor" className={inputClass(!!errors.flavor)} {...register("flavor")}>
          {c.flavors.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </Field>

      <Field label={c.design} htmlFor="cc-design" error={errors.designNote?.message} className="sm:col-span-2">
        <textarea
          id="cc-design"
          rows={4}
          placeholder={c.designPlaceholder}
          className={cn(inputClass(!!errors.designNote), "h-auto py-3")}
          {...register("designNote")}
        />
      </Field>

      {/* Reference photo (client-side preview only) */}
      <div className="sm:col-span-2">
        <p className="mb-1.5 text-sm font-semibold">{c.photo}</p>
        <AnimatePresence mode="wait" initial={false}>
          {photo ? (
            <m.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-4 rounded-3xl bg-white p-3 ring-1 ring-choco/10">
              <img src={photo.url} alt={c.photoSelected} className="size-24 rounded-2xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{photo.name}</p>
                <p className="mt-1 text-xs text-choco-soft">{c.photoAfter}</p>
              </div>
              <button type="button" onClick={removePhoto} aria-label={c.photoRemove} className="grid size-10 place-items-center rounded-full hover:bg-card-deep">
                <CloseIcon className="size-5" />
              </button>
            </m.div>
          ) : (
            <m.label
              key="drop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              htmlFor="cc-photo"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                onFile(e.dataTransfer.files?.[0]);
              }}
              className="flex cursor-pointer flex-col items-center gap-2 rounded-3xl border-2 border-dashed border-choco/20 bg-white px-6 py-8 text-center transition hover:border-berry/50 hover:bg-white"
            >
              <span className="grid size-12 place-items-center rounded-full bg-butter-soft">
                <UploadIcon className="size-6" />
              </span>
              <span className="text-sm font-semibold">{c.photoUpload}</span>
              <span className="text-xs text-choco-soft">{fmt(c.photoFormats, { mb: MAX_PHOTO_MB })}</span>
            </m.label>
          )}
        </AnimatePresence>
        <input ref={fileRef} id="cc-photo" type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
        {photoError && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-berry">
            {photoError}
          </p>
        )}
      </div>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-semibold">{c.receive}</legend>
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-cream-deep p-1">
          {(
            [
              { v: "pickup", l: c.pickup },
              { v: "delivery", l: c.delivery },
            ] as const
          ).map((o) => (
            <button
              key={o.v}
              type="button"
              aria-pressed={deliveryType === o.v}
              onClick={() => setValue("deliveryType", o.v, { shouldValidate: true })}
              className={cn("rounded-xl px-3 py-3 text-sm font-semibold transition", deliveryType === o.v ? "bg-white" : "text-choco-soft")}
            >
                {o.l}
            </button>
          ))}
        </div>
      </fieldset>

      {deliveryType === "delivery" && (
        <Field label={t.checkout.address} htmlFor="cc-address" error={errors.address?.message} className="sm:col-span-2">
          <input id="cc-address" autoComplete="street-address" placeholder={t.checkout.addressPlaceholder} className={inputClass(!!errors.address)} {...register("address")} />
        </Field>
      )}

      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className={cn(btn.base, btn.telegram, btn.lg, "w-full")}>
          <TelegramIcon className="size-5" /> {c.submit}
        </button>
        <p className="mt-3 text-center text-xs text-choco-soft">
          {c.note}
        </p>
      </div>
    </form>
  );
}

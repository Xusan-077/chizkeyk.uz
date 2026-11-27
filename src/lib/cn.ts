export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const btn = {
  base: "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none",
  primary: "bg-berry text-white hover:bg-berry-dark",
  dark: "bg-choco text-cream hover:bg-choco/90",
  outline: "border border-choco/20 bg-white/60 text-choco hover:bg-white backdrop-blur",
  telegram: "bg-telegram text-white hover:brightness-110",
  lg: "h-13 px-7 text-base",
  md: "h-11 px-5 text-sm",
  sm: "h-9 px-4 text-sm",
};

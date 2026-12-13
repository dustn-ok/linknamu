type LinkCardProps = {
  title: string;
  url: string;
  icon?: React.ReactNode;
};

export default function LinkCard({ title, url, icon }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-16 w-full items-center justify-center gap-2.5 rounded-3xl border border-white/80 bg-white/40 px-6 text-base font-semibold shadow-[0_8px_24px_-10px_rgb(150_85_45/0.28)] backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_14px_30px_-12px_rgb(150_85_45/0.38)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none"
    >
      {icon}
      {title}
    </a>
  );
}

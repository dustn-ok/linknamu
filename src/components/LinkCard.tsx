type LinkCardProps = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-16 w-full items-center justify-center rounded-2xl border-2 border-foreground px-4 text-base font-medium transition hover:bg-foreground hover:text-background active:scale-[0.98]"
    >
      {title}
    </a>
  );
}

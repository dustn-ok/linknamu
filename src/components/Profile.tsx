type ProfileProps = {
  name: string;
  bio: string;
  imageUrl?: string;
};

export default function Profile({ name, bio, imageUrl }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={`${name} 프로필 사진`}
          className="h-36 w-36 rounded-full border-2 border-foreground object-cover"
        />
      ) : (
        <div
          aria-label={`${name} 프로필 사진`}
          className="flex h-36 w-36 items-center justify-center rounded-full border-2 border-foreground text-4xl font-semibold"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-6 text-xl font-semibold">{name}</h1>
      <p className="mt-1 text-base text-foreground/70">{bio}</p>
    </section>
  );
}

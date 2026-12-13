type ProfileProps = {
  name: string;
  bio: string;
  imageUrl?: string;
};

export default function Profile({ name, bio, imageUrl }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      <div className="rounded-full bg-linear-to-b from-white to-white/50 p-1.5 shadow-[0_2px_6px_rgb(120_70_40/0.10),0_18px_40px_-8px_rgb(150_85_45/0.35)]">
        {imageUrl ? (
          <div className="h-32 w-32 overflow-hidden rounded-full sm:h-36 sm:w-36">
            {/* 살짝 확대해 사진 가장자리의 여백이 보이지 않게 한다 */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={`${name} 프로필 사진`}
              className="h-full w-full scale-110 object-cover"
            />
          </div>
        ) : (
          <div
            aria-label={`${name} 프로필 사진`}
            className="flex h-32 w-32 items-center justify-center rounded-full text-4xl font-semibold sm:h-36 sm:w-36"
          >
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-7 break-keep text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2.5 break-keep text-[15px] leading-relaxed text-muted">{bio}</p>
    </section>
  );
}

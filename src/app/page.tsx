import GitHubIcon from "@/components/GitHubIcon";
import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";

// TODO: 아래는 모두 더미 값입니다. 실제 내용으로 교체하세요.
const profile = {
  name: "책 쓰는 사서 연수",
  bio: "밑줄 그은 문장을 일상과 잇습니다",
  imageUrl: "/profile_yeonsu.png",
};

const links = [
  { id: "github", title: "GitHub", url: "https://github.com/dustn-ok", icon: <GitHubIcon /> },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center p-4">
      <div className="flex w-full max-w-md flex-col items-center rounded-3xl border-2 border-foreground px-8 py-16">
        <Profile
          name={profile.name}
          bio={profile.bio}
          imageUrl={profile.imageUrl}
        />
        <ul className="mt-12 flex w-full flex-col gap-3">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard title={link.title} url={link.url} icon={link.icon} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

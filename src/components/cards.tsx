import Image from "next/image";
import Link from "next/link";
import { articlePath, TOPICS, type Article } from "@/content/articles";

export function Card({ article, lead = false }: { article: Article; lead?: boolean }) {
  return (
    <Link className={lead ? "lead" : "card"} href={articlePath(article.slug)}>
      <Image src={article.hero.src} alt={article.hero.alt} width={1600} height={900} preload={lead}
        sizes={lead ? "(max-width: 860px) 100vw, 720px" : "(max-width: 860px) 100vw, 380px"} />
      <div>
        <span className="kicker">{TOPICS[article.topic].name}</span>
        <h2>{article.title}</h2>
        <p>{article.dek}</p>
      </div>
    </Link>
  );
}

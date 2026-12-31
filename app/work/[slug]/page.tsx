import { assetPath } from "../../paths";
import { projects } from "../../data";
import { notFound } from "next/navigation";
import Image from "next/image";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return {
    title:
      projects.find((p) => p.slug === slug)?.title + " | Muhammed Munavvir C",
  };
}
export default async function Study({ params }: Props) {
  const { slug } = await params,
    p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <article>
      <a href={assetPath("/#work")}>← Selected Works</a>
      <h1>{p.title}</h1>
      <p>{p.overview}</p>
      {p.status}
      <Image
        src={p.image}
        width={1400}
        height={1050}
        alt={p.title + " interface mockup"}
        priority
      />
      <small>Concept mockup · Proposed technical approach below</small>
      {[
        ["Problem", p.problem],
        ["Proposed solution", p.solution],
        ["System architecture", ""],
        ["Dataset", p.data],
        [p.analysis ? "Data preprocessing" : "Implementation plan", p.steps],
        ...(p.analysis
          ? [
              ["Exploratory data analysis", p.analysis],
              ["Feature engineering", p.features],
            ]
          : []),
        [p.analysis ? "Machine learning methodology" : "Methodology", p.method],
        [
          p.tools ? "Technologies used" : "Technology & disciplines",
          p.tools ?? p.tags,
        ],
        [
          p.analysis ? "Model evaluation" : "Results & evaluation",
          "No measured results reported. " + p.evaluation,
        ],
        ["Limitations", p.limits],
        ["Future improvements", p.future],
      ].map(([k, v]) => (
        <div className="detail" key={k}>
          <h3>{k}</h3>
          {v ? (
            <p>{v}</p>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              {p.flow.map((s, i) => (
                <div key={s}>
                  {i > 0 && "→ "}
                  <span>{s}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      <div className="flex gap-5 flex-wrap items-center my-8">
        {p.github ? (
          <a className="btn dark" href={p.github}>
            GitHub repository ↗
          </a>
        ) : p.tools ? (
          <button disabled className="btn disabled:cursor-default">
            GitHub repository · Link unavailable
          </button>
        ) : null}
        {p.demo && <a href={p.demo}>Demo ↗ </a>}
        <a href={assetPath("/#work")}>← All projects</a>
      </div>
    </article>
  );
}

import { useState } from "react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import { ArrowRight } from "lucide-react";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { projects, categories } from "@/data/projects";
import wheelchairImg from "@/assets/project-wheelchair.png";

const Projects = () => {
  const [activeCat, setActiveCat] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const filtered = activeCat === "All" ? projects : projects.filter((p) => p.cat === activeCat);

  return (
    <>
      <PageHero
        title="Projects"
        subtitle="Innovative engineering projects developed by our students focused on real-world applications in automation and smart technologies."
        bgImage={wheelchairImg}
      />

      <section className="border-b bg-background">
        <div className="container flex gap-2 py-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-1.5 text-sm font-medium rounded-sm border transition-colors ${
                activeCat === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="border rounded-sm overflow-hidden bg-background h-full flex flex-col">
                <div className="relative">
                  <img src={p.img} alt={p.title} loading="lazy" width={640} height={512} className="w-full h-48 object-cover" />
                  <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-sm">{p.cat}</span>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-sm font-bold text-foreground">{p.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">{p.description}</p>
                  <button
                    onClick={() => setSelectedProject(p)}
                    className="inline-flex items-center gap-1 mt-3 text-xs font-medium text-primary hover:underline"
                  >
                    View Details <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
};

export default Projects;

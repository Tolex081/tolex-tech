import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { InkLink } from "@/components/Ink";
import type { Project } from "@/data/projects";

interface Props {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Only opened for projects with a real screenshot or deployment to show. */
const ProjectPreviewModal = ({ project, open, onOpenChange }: Props) => {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] w-[95vw] max-w-4xl overflow-y-auto p-6 sm:p-8">
        <DialogHeader className="text-left">
          <DialogTitle className="font-serif text-[2rem] font-normal leading-tight">{project.title}</DialogTitle>
          <DialogDescription className="text-[1.0625rem] text-muted-foreground">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        <div className="relative aspect-video w-full overflow-hidden rounded-2xl ring-1 ring-inset ring-border">
          {/* A screenshot wins over the live frame: some deployments refuse to be framed. */}
          {project.image ? (
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              width={1440}
              height={810}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          ) : project.live ? (
            <iframe
              src={project.live}
              title={`${project.title} live preview`}
              className="h-full w-full"
              loading="lazy"
              /* No allow-same-origin: combined with allow-scripts it would let the
                 framed page escape the sandbox entirely. */
              sandbox="allow-scripts allow-forms allow-popups"
              referrerPolicy="no-referrer"
            />
          ) : null}
        </div>

        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3 text-[0.9375rem]">
          <p className="text-muted-foreground">{project.tech.join(" · ")}</p>
          {project.github && (
            <InkLink href={project.github} target="_blank" rel="noopener noreferrer" tone="accent" arrow="out">
              View code
            </InkLink>
          )}
          {project.live && (
            <InkLink href={project.live} target="_blank" rel="noopener noreferrer" tone="accent" arrow="out">
              Open live demo
            </InkLink>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectPreviewModal;

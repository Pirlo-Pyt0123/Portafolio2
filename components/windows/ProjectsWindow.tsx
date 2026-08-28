"use client";

import { useState } from "react";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";
import { projects, type Project } from "@/data/projects";
import { useDesktop } from "../DesktopContext";
import FileIcon from "../FileIcon";
import {
  FileImgIcon,
  FolderImgIcon,
  ImageFileImgIcon,
} from "../icons/UploadedIcons";

function ImagePreview({ project }: { project: Project }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex h-40 w-full items-center justify-center border-2 border-dashed border-[#0a1f1c]/30 bg-[#f4f1e6] text-center text-xs text-[#5a6d68]">
        TODO: agrega aquí una captura real de {project.title}
      </div>
      {project.href && (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs underline decoration-dotted underline-offset-4 hover:text-[#0f3a33]"
        >
          <FiExternalLink size={12} /> Ver proyecto
        </a>
      )}
    </div>
  );
}

function ToolsPreview({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      {project.tags.map((tag) => (
        <span
          key={tag}
          className="border border-[#0a1f1c]/30 bg-white px-2 py-1 text-xs"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export default function ProjectsWindow() {
  const { openWindow } = useDesktop();
  const [openFolder, setOpenFolder] = useState<string | null>(null);

  const project = projects.find((p) => p.title === openFolder) ?? null;

  if (!project) {
    return (
      <div>
        <p className="mb-4 text-xs text-[#5a6d68]">Proyectos /</p>
        <div className="flex flex-wrap gap-x-6 gap-y-4">
          {projects.map((p) => (
            <FileIcon
              key={p.title}
              label={p.title}
              Icon={FolderImgIcon}
              onOpen={() => setOpenFolder(p.title)}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpenFolder(null)}
        className="mb-4 flex items-center gap-1.5 text-xs text-[#5a6d68] hover:text-[#0f3a33]"
      >
        <FiArrowLeft size={12} /> Proyectos / {project.title}
      </button>

      <p className="text-sm leading-relaxed">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-4">
        <FileIcon
          label="Captura.png"
          Icon={ImageFileImgIcon}
          onOpen={() =>
            openWindow(
              `project-${project.title}-image`,
              `${project.title} — Captura.png`,
              <ImagePreview project={project} />,
              360,
            )
          }
        />
        <FileIcon
          label="Herramientas.txt"
          Icon={FileImgIcon}
          onOpen={() =>
            openWindow(
              `project-${project.title}-tools`,
              `${project.title} — Herramientas.txt`,
              <ToolsPreview project={project} />,
              320,
            )
          }
        />
      </div>
    </div>
  );
}

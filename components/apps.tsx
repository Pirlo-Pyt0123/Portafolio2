import { DocumentIcon, EnvelopeIcon } from "./icons/RetroIcons";
import {
  ChromeImgIcon,
  ComputerImgIcon,
  FolderImgIcon,
} from "./icons/UploadedIcons";
import AboutWindow from "./windows/AboutWindow";
import ProjectsWindow from "./windows/ProjectsWindow";
import ContactWindow from "./windows/ContactWindow";
import ComputerWindow from "./windows/ComputerWindow";
import InternetWindow from "./windows/InternetWindow";

export const FIXED_WINDOWS: Record<
  string,
  { title: string; width: number; Content: React.ComponentType }
> = {
  computer: { title: "Computer", width: 360, Content: ComputerWindow },
  internet: { title: "Internet", width: 680, Content: InternetWindow },
  mail: { title: "e-Mail", width: 400, Content: ContactWindow },
  about: { title: "Sobre_mi.txt", width: 420, Content: AboutWindow },
  projects: { title: "Proyectos", width: 480, Content: ProjectsWindow },
};

export const ICONS: {
  kind: keyof typeof FIXED_WINDOWS;
  label: string;
  Icon: React.ComponentType<{ size?: number }>;
}[] = [
  { kind: "computer", label: "Computer", Icon: ComputerImgIcon },
  { kind: "internet", label: "Internet", Icon: ChromeImgIcon },
  { kind: "mail", label: "e-Mail", Icon: EnvelopeIcon },
  { kind: "about", label: "Sobre_mi", Icon: DocumentIcon },
  { kind: "projects", label: "Proyectos", Icon: FolderImgIcon },
];

import {
  SiDiscord as DiscordIcon,
  SiGithub as GithubIcon,
  SiThreads as ThreadsIcon,
  SiX as XIcon,
} from "@icons-pack/react-simple-icons";
import { AppFooter } from "@omnidotdev/thornberry/app-footer";

import app from "@/lib/config/app.config";

import type { ComponentType } from "react";

const socials: {
  label: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
}[] = [
  ...(app.launched
    ? [{ label: "GitHub", href: app.repoUrl, Icon: GithubIcon }]
    : []),
  { label: "Threads", href: app.socials.threads, Icon: ThreadsIcon },
  { label: "X", href: app.socials.x, Icon: XIcon },
  { label: "Discord", href: app.socials.discord, Icon: DiscordIcon },
];

/**
 * Layout footer. Renders the shared Omni `<AppFooter>`, which bakes in the
 * "Made with <symbol> by Omni" credit, the omni.dev link, and the legal links so
 * they can't drift. Can Opener supplies only its catalog symbol, docs link, and
 * social block
 */
const Footer = () => (
  <AppFooter
    appSymbol={app.icon}
    docsUrl={app.launched ? app.docsUrl : undefined}
    orgUrl={app.organization.url}
    className="border-t py-6"
    socials={socials.map(({ label, href, Icon }) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="rounded p-2 transition-colors hover:text-foreground"
      >
        <Icon className="size-4" />
      </a>
    ))}
  />
);

export default Footer;

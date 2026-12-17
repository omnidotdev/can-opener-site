import { Button } from "@omnidotdev/thornberry/button";
import {
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
} from "@omnidotdev/thornberry/tabs";
import { Download } from "lucide-react";

import app from "@/lib/config/app.config";
import CopyButton from "./CopyButton";
import SectionHeading from "./SectionHeading";

interface Channel {
  id: string;
  label: string;
  commands: { comment?: string; command: string }[];
  note: string;
}

const channels: Channel[] = [
  {
    id: "homebrew",
    label: "Homebrew",
    commands: [{ command: "brew install omnidotdev/tap/can-opener" }],
    note: "Installs from the Omni tap.",
  },
  {
    id: "cargo",
    label: "Cargo",
    commands: [{ command: "cargo install can-opener" }],
    note: "Builds from source with a Rust toolchain.",
  },
  {
    id: "aur",
    label: "AUR",
    commands: [
      {
        comment: "prebuilt binary",
        command: "paru -S omnidotdev-can-opener-bin",
      },
      {
        comment: "build from source",
        command: "paru -S omnidotdev-can-opener",
      },
    ],
    note: "Arch Linux. Any AUR helper works.",
  },
  {
    id: "binary",
    label: "Binary",
    commands: [],
    note: "Unpack the archive for your platform and put can-opener on your PATH.",
  },
];

/**
 * Install: every channel, one tab each.
 */
const Install = () => (
  <section id="install" className="scroll-mt-20 border-t bg-card py-24">
    <div className="mx-auto max-w-3xl px-4 md:px-6">
      <SectionHeading title="Install">
        A single binary with nothing else to set up. Then run{" "}
        <code className="font-mono font-stretch-semi-condensed text-base text-foreground">
          can-opener check
        </code>{" "}
        in any repository.
      </SectionHeading>

      <TabsRoot defaultValue="homebrew" className="mt-12">
        <div className="flex justify-center">
          <TabsList className="max-w-full overflow-x-auto">
            {channels.map((channel) => (
              <TabsTrigger key={channel.id} value={channel.id}>
                {channel.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {channels.map((channel) => (
          <TabsContent key={channel.id} value={channel.id} className="mt-6">
            {channel.commands.length === 0 ? (
              <div className="flex justify-center">
                <Button size="lg" variant="outline" className="gap-2" asChild>
                  <a
                    href={app.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="size-4" /> Download the latest release
                  </a>
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-1 rounded-2xl border border-tin-800 bg-tin-950 p-2 font-mono font-stretch-semi-condensed text-tin-100 text-xs sm:text-sm">
                {channel.commands.map(({ comment, command }) => (
                  <div key={command} className="flex items-center gap-2 pl-3">
                    <div className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-1.5">
                      {comment && (
                        <span className="block text-tin-400"># {comment}</span>
                      )}
                      <span
                        aria-hidden="true"
                        className="select-none text-lid-400"
                      >
                        ${" "}
                      </span>
                      {command}
                    </div>
                    <CopyButton value={command} />
                  </div>
                ))}
              </div>
            )}
            <p className="mt-3 text-center text-muted-foreground text-sm">
              {channel.note}
            </p>
          </TabsContent>
        ))}
      </TabsRoot>
    </div>
  </section>
);

export default Install;

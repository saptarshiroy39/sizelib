import type { ReactNode } from "react";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions, githubIconLink, pypiIconLink } from "@/lib/layout.shared";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <HomeLayout
      {...baseOptions({ showVersion: false })}
      links={[
        { text: "Documentation", url: "/docs" },
        pypiIconLink,
        githubIconLink,
      ]}
      className="[--fd-layout-width:var(--container-6xl)]"
    >
      {children}
    </HomeLayout>
  );
}

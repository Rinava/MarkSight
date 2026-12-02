import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Contributors, FooterContributors } from "@/components/contributors";

const SITE_URL = "https://marksight.laramateo.com";
const GITHUB_URL = "https://github.com/Rinava/MarkSight";
const PORTFOLIO_URL = "https://laramateo.com";
const MCP_URL = `${SITE_URL}/api/mcp`;
const MCP_REGISTRY_NAME = "io.github.Rinava/marksight";
const GLAMA_CONNECTOR_URL = `https://glama.ai/mcp/connectors/${MCP_REGISTRY_NAME}`;

export const metadata: Metadata = {
  title: "About",
  description:
    "MarkSight is a free, open source markdown editor created by Lara Mateo. Learn how it keeps your documents private, meet the contributors, and join the community on GitHub.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/about`,
    siteName: "MarkSight",
    title: "About MarkSight - Free, Open Source Markdown Editor",
    description:
      "The story behind MarkSight: a privacy-friendly, open source markdown editor built by Lara Mateo and community contributors.",
  },
};

const faqs = [
  {
    question: "Is MarkSight free to use?",
    answer:
      "Yes. MarkSight is completely free and open source under the MIT license. There are no accounts, subscriptions, or paid tiers — you can also fork the code on GitHub and adapt it to your needs.",
  },
  {
    question: "Where are my documents stored?",
    answer:
      "Your documents never leave your device. MarkSight runs entirely in your browser and saves your work to localStorage automatically. There is no server-side storage and no sign-up.",
  },
  {
    question: "What export formats does MarkSight support?",
    answer:
      "You can download your document as raw Markdown (.md), export it as a styled HTML file, print it to PDF, or preview the generated HTML in a new tab. Exports are generated client-side in your browser.",
  },
  {
    question: "Can I turn a document into a Claude Skill?",
    answer:
      "Yes. Press Create skill to turn any document into an Agent Skill: add a name and description, attach bundled files, and export a ready-to-use SKILL.md folder or .skill bundle for Claude and other AI agents.",
  },
  {
    question: "How do I report a bug or suggest a feature?",
    answer:
      "Open an issue on the MarkSight GitHub repository for bugs and feature requests, or start a thread in GitHub Discussions for questions and ideas. Pull requests are welcome too.",
  },
  {
    question: "Who makes MarkSight?",
    answer:
      "MarkSight was created and is maintained by Lara Mateo, together with open source contributors from the community. Anyone can contribute on GitHub.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: "About MarkSight",
      url: `${SITE_URL}/about`,
      description:
        "About MarkSight, a free and open source markdown editor with real-time preview, created by Lara Mateo and community contributors.",
      about: {
        "@type": "WebApplication",
        name: "MarkSight",
        url: SITE_URL,
      },
      author: {
        "@type": "Person",
        name: "Lara Mateo",
        url: "https://laramateo.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "MarkSight", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: `${SITE_URL}/about`,
        },
      ],
    },
  ],
};

const ICON_BTN =
  "flex h-9 w-9 items-center justify-center rounded-[9px] border border-ms-border-2 bg-ms-surface text-ms-label transition-colors hover:border-ms-border-hover hover:bg-ms-hover hover:text-ms-primary-ink";
const LINK =
  "font-medium text-ms-primary-ink underline decoration-ms-primary-ink/40 underline-offset-4 transition-colors hover:decoration-ms-primary-ink";
const CODE =
  "rounded-[5px] border border-ms-border-2 bg-ms-tint px-1.5 py-0.5 font-mono text-[13px] break-all text-ms-ink-3";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}
    </a>
  );
}

export default function AboutPage() {
  const year = new Date().getFullYear();

  return (
    <div className="ms-scroll bg-ms-app text-ms-ink flex min-h-dvh flex-col font-sans">
      {/* JSON-LD is non-executable data, so CSP script-src does not apply. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* ── Header ── */}
      <header className="border-ms-border bg-ms-surface sticky top-0 z-10 flex h-[58px] flex-none items-center gap-3.5 border-b px-[18px]">
        <Link href="/" aria-label="MarkSight home">
          <Logo />
        </Link>
        <div className="flex-1" />
        <Link
          href="/"
          className="bg-ms-primary flex h-[34px] items-center gap-[7px] rounded-[9px] px-[15px] text-[13px] font-semibold text-white shadow-[var(--ms-shadow-primary)] transition-[filter] hover:brightness-[1.07]"
        >
          <span>Open editor</span>
          <ArrowRight className="h-[15px] w-[15px]" aria-hidden="true" />
        </Link>
        <div className="bg-ms-border h-[22px] w-px" />
        <ThemeToggle />
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View on GitHub"
          className={ICON_BTN}
        >
          <GithubIcon className="h-[17px] w-[17px]" aria-hidden="true" />
        </a>
      </header>

      {/* ── Content ── */}
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 sm:py-16">
        <article className="space-y-12">
          <header className="space-y-4">
            <h1 className="text-ms-ink-strong text-[2.2rem] font-bold tracking-[-0.02em]">
              About Mark<span className="text-ms-primary-ink">Sight</span>
            </h1>
            <p className="text-ms-ink-body text-[15px] leading-[1.7]">
              MarkSight is a free, open source markdown editor that runs entirely in your browser.
              It pairs a CodeMirror editor with an instantly-rendered preview, a smart formatting
              toolbar, keyboard shortcuts, a document outline, and Markdown, HTML, and PDF export —
              without accounts, subscriptions, or server-side storage.
            </p>
            <p className="text-ms-ink-body text-[15px] leading-[1.7]">
              Your documents are saved to your browser&apos;s localStorage and exports are generated
              client-side, so your writing never leaves your device. You can also turn any document
              into an <strong className="text-ms-ink-strong font-semibold">Agent Skill</strong> for
              Claude and other AI agents in one click.
            </p>
            <Link
              href="/"
              className="text-ms-primary-ink inline-flex items-center gap-1.5 text-[15px] font-semibold hover:underline"
            >
              Open the editor
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </header>

          <section className="space-y-3">
            <h2 className="text-ms-primary-strong text-[1.5rem] font-semibold">
              Use it from Claude
            </h2>
            <p className="text-ms-ink-body text-[15px] leading-[1.7]">
              MarkSight is also a remote{" "}
              <ExternalLink href="https://modelcontextprotocol.io">MCP</ExternalLink> server. Claude
              and other MCP clients can call it to package a document as an Agent Skill, validate
              SKILL.md frontmatter, render Markdown to HTML, and read a document&apos;s outline and
              metrics. Point your client at <code className={CODE}>{MCP_URL}</code>. There is no
              account or API key.
            </p>
            <p className="text-ms-ink-body text-[15px] leading-[1.7]">
              Unlike the editor, these tools run on MarkSight&apos;s server. The text you send is
              processed there and returned. It is not stored.
            </p>
            <p className="text-ms-ink-body text-[15px] leading-[1.7]">
              The connector is listed on{" "}
              <ExternalLink href={GLAMA_CONNECTOR_URL}>Glama</ExternalLink> and in the official MCP
              Registry as <code className={CODE}>{MCP_REGISTRY_NAME}</code>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-ms-primary-strong text-[1.5rem] font-semibold">A place to talk</h2>
            <p className="text-ms-ink-body text-[15px] leading-[1.7]">
              MarkSight is developed in the open, and the conversation happens on GitHub:
            </p>
            <ul className="ml-1 space-y-2">
              <li className="text-ms-ink-body flex gap-2 text-[15px] leading-[1.7]">
                <span aria-hidden="true" className="text-ms-primary-ink">
                  •
                </span>
                <span>
                  <ExternalLink href={`${GITHUB_URL}/discussions`}>GitHub Discussions</ExternalLink>{" "}
                  — ask questions, share what you&apos;re building, or propose ideas.
                </span>
              </li>
              <li className="text-ms-ink-body flex gap-2 text-[15px] leading-[1.7]">
                <span aria-hidden="true" className="text-ms-primary-ink">
                  •
                </span>
                <span>
                  <ExternalLink href={`${GITHUB_URL}/issues`}>GitHub Issues</ExternalLink> — report
                  bugs and request features.
                </span>
              </li>
              <li className="text-ms-ink-body flex gap-2 text-[15px] leading-[1.7]">
                <span aria-hidden="true" className="text-ms-primary-ink">
                  •
                </span>
                <span>
                  <ExternalLink href={`${GITHUB_URL}/blob/main/CONTRIBUTING.md`}>
                    Contributing guide
                  </ExternalLink>{" "}
                  — everything you need to land your first pull request.
                </span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-ms-primary-strong text-[1.5rem] font-semibold">Contributors</h2>
            <p className="text-ms-ink-body text-[15px] leading-[1.7]">
              MarkSight is better because of the people who report bugs, suggest features, and open
              pull requests. Thank you!
            </p>
            <Contributors />
            <p className="text-ms-ink-body text-[15px] leading-[1.7]">
              Want to join them? Look for issues labelled{" "}
              <ExternalLink
                href={`${GITHUB_URL}/issues?q=is%3Aopen+label%3A%22good+first+issue%22`}
              >
                good first issue
              </ExternalLink>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-ms-primary-strong text-[1.5rem] font-semibold">
              Who&apos;s behind it
            </h2>
            <p className="text-ms-ink-body text-[15px] leading-[1.7]">
              MarkSight was created and is maintained by{" "}
              <ExternalLink href={PORTFOLIO_URL}>Lara Mateo</ExternalLink> (
              <ExternalLink href="https://github.com/Rinava">@Rinava</ExternalLink> on GitHub), and
              developed together with open source contributors from around the world.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-ms-primary-strong text-[1.5rem] font-semibold">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="border-ms-border-2 bg-ms-surface rounded-[13px] border p-5"
                >
                  <h3 className="text-ms-ink-strong text-[16px] font-semibold">{faq.question}</h3>
                  <p className="text-ms-ink-body mt-1.5 text-[14px] leading-[1.65]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>

      {/* ── Footer ── */}
      <footer className="border-ms-border bg-ms-surface text-ms-muted-3 flex flex-none flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t px-4 py-4 text-[12px]">
        <span>
          Made with <span aria-hidden="true">🫶</span> by{" "}
          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ms-primary-ink font-medium hover:underline"
          >
            laramateo.com
          </a>
        </span>
        <span aria-hidden="true">·</span>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-ms-primary-ink transition-colors"
        >
          GitHub
        </a>
        <span aria-hidden="true">·</span>
        <Link href="/" className="hover:text-ms-primary-ink transition-colors">
          Editor
        </Link>
        <FooterContributors separator={<span aria-hidden="true">·</span>} />
        <span aria-hidden="true">·</span>
        <span title={`© ${year} laramateo.com. All rights reserved.`}>© {year}</span>
      </footer>
    </div>
  );
}

/** Everything about this site that is the same on each page. */
export const site = {
  name: "impostorwatch",
  toolName: "impostorwatch",
  tool: "https://github.com/impostorwatch/impostorwatch",
  source: "https://github.com/impostorwatch/web",
  /** After this many days a page says that its results are old. */
  oldAfterDays: 2,
  limits: "A package that is missing here is not proven safe.",
  menu: [
    ["index.html", "Findings"],
    ["official.html", "Official packages"],
    ["method.html", "What the results mean"],
  ] as [path: string, text: string][],
};

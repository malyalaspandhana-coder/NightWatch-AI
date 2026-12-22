
interface GitHubIssue {
  number: number;
  title: string;
  state: string;
  html_url: string;
  created_at: string;
  labels: { name: string }[];
}

function classifyIssue(title: string): string {
  const text = title.toLowerCase();

  if (
    text.includes("security") ||
    text.includes("data loss") ||
    text.includes("crash")
  ) {
    return "CRITICAL";
  }

  if (
    text.includes("overflow") ||
    text.includes("failure") ||
    text.includes("error")
  ) {
    return "HIGH";
  }

  if (
    text.includes("bug") ||
    text.includes("incorrect")
  ) {
    return "MEDIUM";
  }

  return "LOW";
}

async function collectIssues() {
  const owner = "facebook";
  const repo = "react";

  const apiUrl =
    `https://api.github.com/repos/${owner}/${repo}/issues?per_page=5`;

  console.log("NightWatch AI - GitHub Issue Triage");
  console.log("Fetching GitHub issues...\n");

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const issues: GitHubIssue[] = await response.json();

    const actualIssues = issues.filter(
      issue => !("pull_request" in issue)
    );

    for (const issue of actualIssues) {
      const priority = classifyIssue(issue.title);

      console.log("--------------------------------");
      console.log("Issue Number:", issue.number);
      console.log("Title:", issue.title);
      console.log("Status:", issue.state);
      console.log("Priority:", priority);
      console.log(
        "Labels:",
        issue.labels.map(label => label.name).join(", ") || "None"
      );
      console.log("Created:", issue.created_at);
      console.log("URL:", issue.html_url);
    }

    console.log("\nTotal issues collected:", actualIssues.length);

  } catch (error) {
    console.error("Collection failed:", error);
  }
}

void collectIssues();

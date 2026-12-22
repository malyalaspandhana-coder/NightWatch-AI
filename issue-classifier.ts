interface Issue {
  number: number;
  title: string;
}

function classifyIssue(issue: Issue): string {
  const title = issue.title.toLowerCase();

  if (
    title.includes("security") ||
    title.includes("data loss") ||
    title.includes("crash")
  ) {
    return "CRITICAL";
  }

  if (
    title.includes("overflow") ||
    title.includes("failure") ||
    title.includes("error")
  ) {
    return "HIGH";
  }

  if (
    title.includes("bug") ||
    title.includes("incorrect")
  ) {
    return "MEDIUM";
  }

  return "LOW";
}

const issue: Issue = {
  number: 38887,
  title:
    "[Fizz] Dev builds overflow the stack on deep trees because retryNode wraps each element in debugTask.run"
};

console.log("NightWatch AI - Issue Classifier");
console.log("Issue:", issue.number);
console.log("Title:", issue.title);
console.log("Priority:", classifyIssue(issue));
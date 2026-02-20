import fs from "fs";

console.log("===== AUTO-AVAILABLE ENV VARIABLES =====");

console.log("GITHUB_SHA:", process.env.GITHUB_SHA);
console.log("GITHUB_REPOSITORY:", process.env.GITHUB_REPOSITORY);
console.log("GITHUB_ACTOR:", process.env.GITHUB_ACTOR);
console.log("GITHUB_REF:", process.env.GITHUB_REF);
console.log("GITHUB_EVENT_NAME:", process.env.GITHUB_EVENT_NAME);


console.log("\n===== REPO NAME EXTRACTED ======");

const [owner, repo] = process.env.GITHUB_REPOSITORY.split("/");
console.log("Owner:", owner);
console.log("Repo Name:", repo);

console.log("\n===== READ PR DATA FROM EVENT PAYLOAD =====");

const eventPath = process.env.GITHUB_EVENT_PATH;

if (eventPath && fs.existsSync(eventPath)) {
  const eventData = JSON.parse(fs.readFileSync(eventPath, "utf8"));

  if (eventData.pull_request) {
    console.log("PR Number (from event JSON):", eventData.pull_request.number);
    console.log("PR Title (from event JSON):", eventData.pull_request.title);
    console.log("PR Author:", eventData.pull_request.user.login);
    console.log("Source Branch:", eventData.pull_request.head.ref);
    console.log("Target Branch:", eventData.pull_request.base.ref);
    console.log(
        "Source Branch SHA (actual PR commit):",
        eventData.pull_request.head.sha
      );
    console.log("Repo ID:", eventData.repository.id);
  } else {
    console.log("No pull_request object found.");
  }
} else {
  console.log("Event file not found.");
}

console.log("\n===== MANUALLY PASSED VARIABLES =====");

console.log("PR_TITLE_FROM_WORKFLOW:", process.env.PR_TITLE_FROM_WORKFLOW);
console.log("PR_NUMBER_FROM_WORKFLOW:", process.env.PR_NUMBER_FROM_WORKFLOW);
console.log("PROJECT_ID:", process.env.PROJECT_ID);
console.log("CUSTOM_FROM_WORKFLOW:", process.env.CUSTOM_FROM_WORKFLOW);

console.log("\n===== TEST COMPLETE =====");
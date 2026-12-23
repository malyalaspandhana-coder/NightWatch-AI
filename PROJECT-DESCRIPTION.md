# NightWatch AI

### Automated GitHub Issue Monitoring and Triage System

## Project Overview

NightWatch AI is an automated GitHub issue monitoring and triage system designed to simplify the process of collecting, organizing, and prioritizing GitHub issues.

The system connects to the GitHub Issues API to collect issues from a configured repository. It applies predefined rule-based logic to categorize issues into Critical, High, Medium, and Low priority levels.

## Key Features

1. **Automated Issue Collection:** Collects GitHub issues from a configured repository.
2. **Priority Classification:** Categorizes issues using predefined rules.
3. **Activity Logging:** Stores timestamped collection records in JSONL format.
4. **Checkpoint Management:** Tracks previously processed issue IDs to prevent duplicate processing.
5. **Multi-Page Dashboard:** Provides separate pages for Overview, GitHub Issues, Priority Analysis, Activity Logs, Checkpoint Status, and System Information.
6. **Monitoring History:** Displays collection activity and previously stored records.

## Technology Stack

- Frontend: HTML, CSS, JavaScript
- Backend and Automation: Node.js
- Runtime: TypeScript with TSX
- Data Source: GitHub Issues API
- Storage: JSONL logs and JSON checkpoint files
- Dashboard Server: HTTP Server
- Code Quality: SonarQube Cloud

## How It Works

1. The collector connects to the GitHub Issues API.
2. It retrieves issues from the configured repository.
3. It applies predefined rules to assign priority levels.
4. It saves collection results with timestamps.
5. It updates the checkpoint file to avoid processing the same issue again.
6. The dashboard reads local log and checkpoint files to display monitoring information.

## Monitoring Schedule

- Monitoring duration: 6 hours
- Collection interval: 5 minutes
- Checkpoint-based duplicate prevention.

## Project Status

NightWatch AI is a working prototype demonstrating automated GitHub issue collection, rule-based triage, checkpoint management, and dashboard-based monitoring.

## Repository

[GitHub Repository](https://github.com/malyalaspandhana-coder/NightWatch-AI)
## Code Quality – SonarQube Cloud

NightWatch AI uses SonarQube Cloud to analyze code quality and identify potential code issues.

- Integrated with SonarQube Cloud.
- Quality Gate: Passed.
- Used for code quality analysis.
- Helps maintain clean and reliable code.
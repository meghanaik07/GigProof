
# GigProof – A Payment Grievance Assistant

GigProof is a web application designed to help gig delivery partners organise payment-related complaints, prepare clear messages for platform support, and track complaint follow-ups.

## Problem

Delivery partners may face payment issues such as:
- Missing incentives
- Payment discrepancies
- Unexplained deductions

Understanding and reporting these issues can be difficult.

## Solution

GigProof helps workers:
- Select their payment issue.
- Enter expected and received payment details.
- Upload supporting evidence.
- Generate a structured complaint message.
- Copy the complaint for submission through official platform support channels.
- Keep a local record of complaint follow-ups.

## Tech Stack

- React
- JavaScript
- Vite
- CSS
- Flagsmith
- Browser Local Storage
- Lucide React

## Flagsmith Integration

GigProof uses the Flagsmith JavaScript SDK and a feature flag named `guided_grievance_flow`.

The feature flag controls two complaint form experiences:

**Flag ON – Guided Form**
- Divides the complaint form into three steps.
- Guides users through the information they need to enter.

**Flag OFF – Standard Form**
- Displays all complaint form fields together.

This allows both experiences to be tested without changing the application code.

## Experiment Tracking

GigProof includes basic local experiment tracking.

It records two events:
- Complaint form started.
- Complaint completed.

The metrics are stored in the browser's local storage and separated into guided and standard variants.

The current implementation supports manual testing. It does not provide randomized traffic allocation, centralised analytics, or real-world user research.

## Run Locally

1. Install Node.js.
2. Clone this repository.
3. Open the project folder in VS Code.
4. Run `npm install`.
5. Create a `.env` file in the project root.
6. Add your Flagsmith Development Environment ID:

   `VITE_FLAGSMITH_ENVIRONMENT_ID=your_environment_id`

7. Run `npm run dev`.
8. Open the local URL displayed in the terminal.

## Flagsmith Setup

1. Create or open a Flagsmith project.
2. Open the Development environment.
3. Create a feature named `guided_grievance_flow`.
4. Copy the Development Environment ID.
5. Add the ID to your `.env` file.
6. Enable or disable the feature to switch between the two form experiences.
7. Restart the Vite development server after changing environment variables.

## Limitations

- GigProof is a frontend prototype.
- It does not connect to delivery platforms' internal payment systems.
- It does not automatically submit complaints or guarantee payment resolution.
- Complaint and tracking details are stored locally in the browser, not in a cloud database.
- Evidence file contents are not uploaded to a server.
- Local experiment metrics are prototype testing data, not evidence of real-world user behaviour.

## Project Goal

To make payment grievance preparation simpler and more organised for gig delivery partners.

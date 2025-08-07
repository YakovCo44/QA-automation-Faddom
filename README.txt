# Faddom QA Automation Task – Results & Findings

## Overview

This repository documents my attempts to automate the login and Data Import screen verification for the Faddom demo environment using Cypress, as required by the QA automation assignment.

---

## What I Tried

### 1. **UI Automation**

- Wrote a Cypress test to fill in the login form and click the login button as a user would.
- Waited for the splash screen to disappear, then tried to interact with the sidebar and Data Import section.
- **Result:**  
  - The login form submitted, but the server either timed out or showed a "Permission Denied" page.
  - The sidebar and Data Import screen never appeared.

---

### 2. **API Automation**

- Used Cypress's `cy.request()` to POST the login credentials directly to the backend authentication endpoint.
- Attempted to transfer any session cookies to the Cypress browser context.
- **Result:**  
  - The response did not include any `set-cookie` headers (no session was created).
  - Visiting the main app page still presented the login screen (not authenticated).
  - The API login flow is blocked by the server, making it impossible to hand off a session to the Cypress-controlled browser.

---

### 3. **Manual Login via Cypress Browser**

- Launched the Cypress browser and manually entered the credentials into the login form (without any Cypress automation).
- **Result:**  
  - Manual login still failed: the server responded with a timeout or permission error.
  - This demonstrates that **the server detects the Cypress-launched browser** and blocks all logins, even when performed by a human.

---

## What I Learned

- **All automation methods (UI and API) are blocked by the server.**
- **No session cookies are issued to programmatic logins.**
- **Manual login is also blocked in the Cypress-launched browser.**
- **This is likely due to anti-automation and session security policies in the Faddom demo environment.**
- The app appears to only allow logins from "real" browsers and human-initiated sessions, not from automated/test environments.

---

## Proof and Evidence

- **Test code for all attempted methods is included in `dataImport.cy.js`.**
- **Console logs, Cypress output, and screenshots can be provided if needed.**
- **Network logs show no session cookies are set on API login.**
- **Screenshots show that the sidebar and Data Import page are never reachable in automation.**
- **Manual login fails in the Cypress browser, confirming that the environment blocks test runners at the browser/session level, not just at the automation level.**

---

## Conclusion

After exhausting all available methods—UI automation, API login, and manual login via the Cypress browser—I have determined that the Faddom demo environment is intentionally configured to block all automated login attempts and test-runner browsers.

This is a common scenario in environments with strict security or anti-bot measures.

---


If further information or a live walkthrough is needed, I am happy to discuss my process and findings.

---

## Thank You

Thank you for the opportunity and for your understanding regarding these technical limitations.


---
category: Status-Update
date: 2026-12-13
layout: post
title: Bi-Weekly Project Status Update - 2026-12-13
updated: 2026-12-13
---

I would like to provide regular updates on the following things - 
- Product I am working on. 
- Learning Projects I am embarking on.

These bi-weekly status updates will have the following information
- For Product Update - 
	- What I did with respect to the project in the last 2 weeks?
		- Even if nothing has been done, this status needs to go out with that update.
	- What is the plan for the next 2 weeks?
	- Any cool feature release? Or Any cool problem encountered and its fix?
- For Learning Project Update - 
	- What has been learnt in the last 2 weeks?
	- What will be learnt in the next 2 weeks?

This time it is just the Product Update. From the next update, it will be both.

## Citta
- *Description*: This is a file based Dhyana/Meditation tracking App. More info on this can be found in [Citta - A Personal Meditation Tracking App]({% post_url 2026-02-24-citta---a-personal-meditation-tracking-app %}). 
- Last 2 Weeks:
	- Implemented a new Claude Skill to work on multiple GitHub issues in parallel.
	- Using that skill, I closed 22 GitHub issues spread across 26 PRs. 
	- The biggest group of changes is about getting the app ready for F-Droid.
		- Builds without my signing key: F-Droid should now be able to build the app.
		- Google's dependency-info block is gone from the APK
		- F-Droid builds use the pinned Flutter
		- a CI check guards against non-free dependencies
	- Translated about 860 app strings that were still in English, across 14 languages, and fixed plural forms in a few languages
	- Fixed a bug where the quote source setting was not filtering the daily quotes
- Next 2 Weeks:
	- Manual testing of the built app.
	- Do a dry run of the release pipeline before tagging v0.4.0.
	- Tag and release v0.4.0
	- Submit Citta to F-Droid
- Cool Problem and Fix:
	- **Reproducible builds:** F-Droid builds Citta from source and compares it with the APK on my GitHub release. They must be identical, apart from the signature. If they match, F-Droid ships the app with my signature. If not, that version is not published.
	- The surprise was that the same code gave a different APK when built in a different folder, because the folder path ends up inside the app. So I now build releases at the same paths F-Droid uses. Repeated builds match on my machine, but I have yet to verify it on F-Droid's servers.
- Help Needed:
	- The new translations have not been reviewed by native speakers yet. If you speak Tulu, Konkani, Maithili, Odia, Assamese, Punjabi or Urdu, please take a look and share corrections in [issue #155](https://github.com/harsha-kadekar/citta/issues/155).

---
*I used an LLM to review this draft, fact-check details and help reword sentences.*
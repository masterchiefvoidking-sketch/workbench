# Boundaries

workbench has one job: **focused work**. This document defines what belongs and what does not.

## Allowed

| Domain | Scope |
|--------|-------|
| **projects** | Create, list, view, pause, archive project containers for work |
| **sessions** | Time-boxed work periods with goals, checklists, notes, summaries |
| **tasks** | Actionable items tied to projects with status and priority |
| **files** | References to workspace files (paths, kinds) — not a media library |
| **notes** | Short-form project notes for context during work |
| **verification** | Records of verification runs (build, test, lint) with status and output |
| **git status** | Read-only snapshots of branch, dirty state, ahead/behind counts |

## Forbidden

| Area | Reason |
|------|--------|
| **AI reasoning** | workbench is a desk, not an agent platform |
| **Long-term memory archive** | Not a knowledge base or memoir system |
| **Finance** | Outside focused-work scope |
| **Media library** | Not a photo/video/music app |
| **Ecosystem governance** | Not a company shell or universe manager |
| **Agent orchestration** | No multi-agent coordination |
| **Auth / cloud accounts** | Local-first; no login required |
| **Social / chat system** | Not a communication platform |

## Evaluation checklist

Before adding any feature, ask:

1. Does it help the user **plan, perform, verify, or review** work?
2. Is it in the **Allowed** list above?
3. Is it **not** in the **Forbidden** list?
4. Can it work **locally** without cloud dependency?
5. Will it be **honestly labeled** if using mock/seed data?

If any answer fails, the feature does not belong in workbench.

## Generation 2 note

This repository is Generation 2. It must not import concepts, names, or architecture from Generation 1 research repos. workbench stands alone as a focused workspace tool.

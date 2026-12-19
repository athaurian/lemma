---
id: calc1-notes-varberg-calculus-c0378-q013
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 13
question_label: '13'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q013.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
audit_notes:
- Recovered on 2026-12-15 from a render of PDF p. 382. Problem 13 prints no limits. The pi/4 superscript in the span dump belongs to problem 15.
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\sin\sqrt{t}}{\sqrt{t}}\,dt$

## Hint

Substitute $u = \sqrt{t}$.

## Solution

Let $u = \sqrt{t}$, so $du = \frac{dt}{2\sqrt{t}}$. Then $\int \frac{\sin\sqrt{t}}{\sqrt{t}}\,dt = 2\int\sin u\,du = \boxed{-2\cos\sqrt{t} + C}$.

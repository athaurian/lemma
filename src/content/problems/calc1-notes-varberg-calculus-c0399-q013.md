---
id: calc1-notes-varberg-calculus-c0399-q013
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 13
question_label: '13'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q013.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_{-2}^{-3} \frac{\sqrt{t^2-1}}{t^3}\,dt$

## Hint

Substitute $u = \sqrt{t^2-1}$.

## Solution

Let $u = \sqrt{t^2-1}$, so $u^2 = t^2-1$ and $u\,du = t\,dt$. Then $\frac{\sqrt{t^2-1}}{t^3}\,dt = \frac{u^2}{(u^2+1)^2}\,du$ and $\int\frac{u^2}{(u^2+1)^2}\,du = \frac{1}{2}\arctan u-\frac{u}{2(u^2+1)}+C$. The limits $t = -2$ and $t = -3$ give $u = \sqrt{3}$ and $u = \sqrt{8}$, so the value is $\boxed{\frac{1}{2}\left(\arctan\sqrt{8}-\arctan\sqrt{3}\right)-\frac{\sqrt{8}}{18}+\frac{\sqrt{3}}{8}}$.

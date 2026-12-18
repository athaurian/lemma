---
id: calc1-notes-varberg-calculus-c0399-q112
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 23
question_label: '23'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q112.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q113
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q113
- calc1-notes-varberg-calculus-c0399-q111
- calc1-notes-varberg-calculus-c0399-q110
- calc1-notes-varberg-calculus-c0399-q109
- calc1-notes-varberg-calculus-c0399-q108
- calc1-notes-varberg-calculus-c0399-q107
- calc1-notes-varberg-calculus-c0399-q106
- calc1-notes-varberg-calculus-c0399-q105
- calc1-notes-varberg-calculus-c0399-q104
- calc1-notes-varberg-calculus-c0399-q103
- calc1-notes-varberg-calculus-c0399-q102
---

## Problem

(a) $\int \frac{y\,dy}{\sqrt{3y+5}}$ (b) $\int \frac{\sin t\cos t}{\sqrt{3\sin t+5}}\,dt$

## Hint

Substitute $u = 3y+5$ in (a) and $u = 3\sin t+5$ in (b).

## Solution

(a) With $u = 3y+5$: $\frac{1}{9}\int(u-5)u^{-1/2}du = \frac{2}{27}u^{3/2}-\frac{10}{9}u^{1/2}+C = \boxed{\frac{2(3y-10)\sqrt{3y+5}}{27}+C}$. (b) With $u = 3\sin t+5$, $du = 3\cos t\,dt$: $\frac{1}{9}\int(u-5)u^{-1/2}du = \boxed{\frac{2(3\sin t-10)\sqrt{3\sin t+5}}{27}+C}$.

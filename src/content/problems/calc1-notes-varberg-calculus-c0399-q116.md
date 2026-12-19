---
id: calc1-notes-varberg-calculus-c0399-q116
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 27
question_label: '27'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q116.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\cos t\sin t}{\sqrt{2\cos t+1}}\,dt$

## Hint

Substitute $u = 2\cos t+1$.

## Solution

With $u = 2\cos t+1$, $\cos t = (u-1)/2$ and $\sin t\,dt = -du/2$: $-\frac{1}{4}\int\frac{u-1}{\sqrt u}\,du = -\frac{1}{4}\left(\frac{2}{3}u^{3/2}-2u^{1/2}\right)+C = \boxed{\frac{(1-\cos t)\sqrt{2\cos t+1}}{3}+C}$.

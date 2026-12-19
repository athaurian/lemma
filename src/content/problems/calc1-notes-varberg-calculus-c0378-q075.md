---
id: calc1-notes-varberg-calculus-c0378-q075
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 17
question_label: '17'
points: null
language: en
topics:
- integration-techniques
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q075.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_1^e \sqrt{t}\ln t\,dt$

## Hint

Parts with $u = \ln t$, $dv = \sqrt{t}\,dt$.

## Solution

With $u = \ln t$, $dv = t^{1/2}dt$: $du = dt/t$, $v = \frac{2}{3}t^{3/2}$, so $\int\sqrt{t}\ln t\,dt = \frac{2}{3}t^{3/2}\ln t - \frac{2}{3}\int t^{1/2}dt = \frac{2}{3}t^{3/2}\ln t - \frac{4}{9}t^{3/2} + C$. Hence $\left[\frac{2}{9}t^{3/2}(3\ln t - 2)\right]_1^e = \boxed{\frac{2}{9}(e^{3/2}+2)}$.

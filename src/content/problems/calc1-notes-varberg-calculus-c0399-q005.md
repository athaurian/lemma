---
id: calc1-notes-varberg-calculus-c0399-q005
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 5
question_label: '5'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q005.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_1^2 \frac{dt}{\sqrt{t}+e}$

## Hint

Substitute $u = \sqrt{t}$.

## Solution

Let $u = \sqrt{t}$, so $t = u^2$ and $dt = 2u\,du$. Then $\int \frac{2u\,du}{u+e} = 2\int\left(1-\frac{e}{u+e}\right)du = 2u-2e\ln|u+e|$. With $u$ running from $1$ to $\sqrt{2}$, the value is $\boxed{2(\sqrt{2}-1)-2e\ln\frac{\sqrt{2}+e}{1+e}}$.

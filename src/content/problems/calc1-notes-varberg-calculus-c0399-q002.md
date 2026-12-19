---
id: calc1-notes-varberg-calculus-c0399-q002
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 2
question_label: '2'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q002.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x\sqrt[3]{x+\pi}\,dx$

## Hint

Substitute $u = \sqrt[3]{x+\pi}$.

## Solution

Let $u = \sqrt[3]{x+\pi}$, so $x = u^3-\pi$ and $dx = 3u^2\,du$. Then $\int (u^3-\pi)u\cdot 3u^2\,du = 3\int (u^6-\pi u^3)\,du = \frac{3}{7}u^7-\frac{3\pi}{4}u^4+C = \boxed{\frac{3}{7}(x+\pi)^{7/3}-\frac{3\pi}{4}(x+\pi)^{4/3}+C}$.

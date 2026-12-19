---
id: calc1-notes-varberg-calculus-c0399-q073
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 38
question_label: '38'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q073.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^6-17}{4x^2+x-12}\,dx$

## Hint

The integrand is improper. Divide, then decompose the remainder over the roots $\frac{-1\pm\sqrt{193}}{8}$.

## Solution

Long division gives $x^4/4-x^3/16+49x^2/64-97x/256+2449/1024$ plus the remainder $-\frac{5(1421x-2396)}{1024(4x^2+x-12)}$. Decomposing over the roots $r_\pm = \frac{-1\pm\sqrt{193}}{8}$ and integrating gives $\boxed{\frac{x^5}{20}-\frac{x^4}{64}+\frac{49x^3}{192}-\frac{97x^2}{512}+\frac{2449x}{1024}-\frac{5(274253+20589\sqrt{193})}{1581056}\ln|8x+1+\sqrt{193}|-\frac{5(274253-20589\sqrt{193})}{1581056}\ln|8x+1-\sqrt{193}|+C}$.

---
id: calc1-notes-varberg-calculus-c0399-q069
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 34
question_label: '34'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q069.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\cos t}{\sin^4 t-16}\,dt$

## Hint

Substitute $u = \sin t$.

## Solution

With $u = \sin t$, $du = \cos t\,dt$ and the integral is $\int\frac{du}{u^4-16} = \frac{1}{32}\ln|u-2|-\frac{1}{32}\ln|u+2|-\frac{1}{16}\arctan\frac{u}{2}+C = \boxed{\frac{1}{32}\ln\left|\frac{\sin t-2}{\sin t+2}\right|-\frac{1}{16}\arctan\frac{\sin t}{2}+C}$.

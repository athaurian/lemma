---
id: calc1-notes-varberg-calculus-c0399-q104
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 15
question_label: '15'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q104.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q113
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q113
- calc1-notes-varberg-calculus-c0399-q112
- calc1-notes-varberg-calculus-c0399-q111
- calc1-notes-varberg-calculus-c0399-q110
- calc1-notes-varberg-calculus-c0399-q109
- calc1-notes-varberg-calculus-c0399-q108
- calc1-notes-varberg-calculus-c0399-q107
- calc1-notes-varberg-calculus-c0399-q106
- calc1-notes-varberg-calculus-c0399-q105
- calc1-notes-varberg-calculus-c0399-q103
- calc1-notes-varberg-calculus-c0399-q102
---

## Problem

(a) $\int \frac{dx}{9-16x^2}$ (b) $\int \frac{e^x\,dx}{9-16e^{2x}}$

## Hint

Both reduce to $\int\frac{du}{9-16u^2}$ with $u = x$ or $u = e^x$.

## Solution

Since $\frac{1}{9-16u^2} = \frac{1}{24}\left(\frac{1}{3-4u}+\frac{1}{3+4u}\right)$, the integral is $\boxed{\frac{1}{24}\ln\left|\frac{3+4u}{3-4u}\right|+C}$. (a) $u = x$. (b) $u = e^x$, $du = e^xdx$.

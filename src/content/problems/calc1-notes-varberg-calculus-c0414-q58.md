---
id: calc1-notes-varberg-calculus-c0414-q58
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 48
question_label: Sample Test Problem 48
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q58.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q274
---

## Problem

Find the volume of the solid created by revolving the region bounded by the $x$-axis and the curve $y = 4x\sqrt{2-x}$ about the $y$-axis.

## Hint

Use shells with radius $x$ and height $4x\sqrt{2-x}$. Then substitute $u = 2-x$.

## Solution

The curve meets the $x$-axis at $x=0$ and $x=2$, so with shells
$$V = 2\pi\int_0^2 x\cdot 4x\sqrt{2-x}\,dx = 8\pi\int_0^2 x^2\sqrt{2-x}\,dx.$$
Let $u = 2-x$, so $x = 2-u$ and $dx = -du$,
$$\int_0^2 x^2\sqrt{2-x}\,dx = \int_0^2 (2-u)^2\sqrt{u}\,du = \int_0^2 \left(4u^{1/2}-4u^{3/2}+u^{5/2}\right)du.$$
So
$$= \frac{8}{3}u^{3/2} - \frac{8}{5}u^{5/2} + \frac{2}{7}u^{7/2}\Bigm|_0^2 = \sqrt{2}\left(\frac{16}{3}-\frac{32}{5}+\frac{16}{7}\right) = \frac{128\sqrt{2}}{105}.$$
Therefore
$$V = 8\pi\cdot\frac{128\sqrt{2}}{105} = \boxed{\frac{1024\sqrt{2}\,\pi}{105}} \approx 43.32.$$

---
id: calc1-notes-varberg-calculus-c0399-q274
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems'
paper_slug: calc1-notes-varberg-calculus-c0399-7-9-sample
question_number: 48
question_label: '48'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q274.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q58
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q58
---

## Problem

Find the volume of the solid created by revolving the region bounded by the $x$-axis and the curve $y = 4x\sqrt{2-x}$ about the $y$-axis.

## Hint

The curve meets the $x$-axis at $x = 0$ and $x = 2$. Use cylindrical shells.

## Solution

$$V = 2\pi\int_0^2 x\cdot 4x\sqrt{2-x}\,dx = 8\pi\int_0^2 x^2\sqrt{2-x}\,dx.$$

With $u = 2-x$, so $x = 2-u$ and $dx = -du$,

$$\int_0^2 x^2\sqrt{2-x}\,dx = \int_0^2 (2-u)^2\sqrt{u}\,du = \int_0^2 \left(4u^{1/2} - 4u^{3/2} + u^{5/2}\right)du = \frac{128\sqrt2}{105}.$$

So

$$V = 8\pi\cdot\frac{128\sqrt2}{105} = \boxed{\frac{1024\sqrt2\,\pi}{105}}.$$

---
id: calc1-notes-varberg-calculus-c0268-q185
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.4
paper_slug: calc1-notes-varberg-calculus-c0268-ps54
question_number: 16
question_label: '16'
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q185.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)
duplicate_of: calc1-notes-varberg-calculus-c0268-q184
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q184
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int 3\sqrt{2x-4}\,dx$$

## Hint

Let $u = 2x-4$, so $du = 2\,dx$.

## Solution

With $u = 2x-4$ and $dx = \frac{du}{2}$,

$$\int 3u^{1/2}\cdot\frac{du}{2} = \frac32\cdot\frac23 u^{3/2}+C = \boxed{(2x-4)^{3/2}+C}.$$

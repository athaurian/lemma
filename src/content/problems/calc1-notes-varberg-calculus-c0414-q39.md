---
id: calc1-notes-varberg-calculus-c0414-q39
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 29
question_label: Sample Test Problem 29
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 817, answers to odd-numbered problems)
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q37
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q26
---

## Problem

$$\int \tan^{3/2}x\sec^4 x\,dx$$

## Hint

Write $\sec^4 x = (1+\tan^2 x)\sec^2 x$ and substitute $u = \tan x$.

## Solution

Since $\sec^4 x = (1+\tan^2 x)\sec^2 x$,
$$\int \tan^{3/2}x\sec^4 x\,dx = \int u^{3/2}(1+u^2)\,du$$
with $u = \tan x$, $du = \sec^2 x\,dx$. So
$$= \int \left(u^{3/2}+u^{7/2}\right)du = \frac{2}{5}u^{5/2} + \frac{2}{9}u^{9/2} + C = \boxed{\frac{2}{5}\tan^{5/2}x + \frac{2}{9}\tan^{9/2}x + C}.$$

## Rubric Notes

Official answer key: $\frac{2}{5}\tan^{5/2}x + \frac{2}{9}\tan^{9/2}x + C$.

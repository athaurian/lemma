---
id: calc1-notes-varberg-calculus-c0414-q51
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 41
question_label: Sample Test Problem 41
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 3
question_format: open
verification: rubric-verified
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 817, answers to odd-numbered problems)
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-slides-07-integral-tentu-q14
- calc1-slides-06-q30
- calc1-slides-06-q29
---

## Problem

$$\int \frac{4x^2+3x+6}{x^2(x^2+3)}\,dx$$

## Hint

Use the decomposition $\frac{A}{x}+\frac{B}{x^2}+\frac{Cx+D}{x^2+3}$.

## Solution

Write
$$\frac{4x^2+3x+6}{x^2(x^2+3)} = \frac{1}{x} + \frac{2}{x^2} + \frac{2-x}{x^2+3},$$
since $4x^2+3x+6 = x(x^2+3) + 2(x^2+3) + (2-x)x^2$. Then
$$\int \frac{4x^2+3x+6}{x^2(x^2+3)}\,dx = \int\frac{dx}{x} + 2\int\frac{dx}{x^2} + \int\frac{2\,dx}{x^2+3} - \int\frac{x\,dx}{x^2+3}.$$
So
$$= \boxed{\ln|x| - \frac{2}{x} + \frac{2}{\sqrt{3}}\arctan\frac{x}{\sqrt{3}} - \frac{1}{2}\ln(x^2+3) + C}.$$

## Rubric Notes

Official answer key: $\ln|x| - \frac{2}{x} - \frac{1}{2}\ln(x^2+3) + \frac{2}{\sqrt{3}}\tan^{-1}\left(\frac{x}{\sqrt{3}}\right) + C$.

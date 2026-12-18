---
id: calc1-notes-varberg-calculus-c0414-q17
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 7
question_label: Sample Test Problem 7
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
- calc1-notes-varberg-calculus-c0414-q15
---

## Problem

$$\int \frac{y-2}{y^2-4y+2}\,dy$$

## Hint

The numerator is half the derivative of the denominator.

## Solution

Let $u = y^2-4y+2$, so $du = (2y-4)\,dy = 2(y-2)\,dy$. Then
$$\int \frac{y-2}{y^2-4y+2}\,dy = \frac{1}{2}\int \frac{du}{u} = \boxed{\frac{1}{2}\ln|y^2-4y+2| + C}.$$

## Rubric Notes

Official answer key: $\frac{1}{2}\ln|y^2-4y+2| + C$.

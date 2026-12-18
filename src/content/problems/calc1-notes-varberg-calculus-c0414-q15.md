---
id: calc1-notes-varberg-calculus-c0414-q15
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 5
question_label: Sample Test Problem 5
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
duplicate_of: calc1-notes-varberg-calculus-c0414-q17
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q17
---

## Problem

$$\int \frac{y^3+y}{y+1}\,dy$$

## Hint

Divide the numerator by the denominator before integrating.

## Solution

By polynomial division,
$$\frac{y^3+y}{y+1} = y^2 - y + 2 - \frac{2}{y+1},$$
because $(y+1)(y^2-y+2) = y^3 + y + 2$. So
$$\int \frac{y^3+y}{y+1}\,dy = \boxed{\frac{y^3}{3} - \frac{y^2}{2} + 2y - 2\ln|y+1| + C}.$$

## Rubric Notes

Official answer key: $\frac{1}{3}y^3 - \frac{1}{2}y^2 + 2y - 2\ln|1+y| + C$.

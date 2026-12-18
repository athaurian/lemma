---
id: calc1-notes-varberg-calculus-c0428-q36
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Review & Preview Problems
paper_slug: calc1-notes-varberg-calculus-c0428
question_number: 26
question_label: Review & Preview Problem 26
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0428-q36.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The book prints the instruction once for the whole set; it is repeated in the statement so the problem stands alone. PDF page 429 is printed page 424.
- The book prints no answer key for the review problems, so the values were checked with SymPy.
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0428-q35
- calc1-notes-varberg-calculus-c0428-q34
---

## Problem

Evaluate the integral for the indicated values of $a$:
$$\int_1^a \frac{1}{x^3}\,dx, \qquad a = 2, 4, 8, 16.$$

## Hint

An antiderivative of $x^{-3}$ is $-\frac{1}{2}x^{-2}$.

## Solution

$$\int_1^a x^{-3}\,dx = \left[-\frac{1}{2x^2}\right]_1^a = \frac{1}{2}\left(1 - \frac{1}{a^2}\right).$$
For $a = 2, 4, 8, 16$:

| $a$ | 2 | 4 | 8 | 16 |
| --- | --- | --- | --- | --- |
| value | 0.375 | 0.46875 | 0.492188 | 0.498047 |

The values approach $1/2$, the value of $\int_1^\infty x^{-3}\,dx$.

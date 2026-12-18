---
id: calc1-notes-varberg-calculus-c0428-q34
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Review & Preview Problems
paper_slug: calc1-notes-varberg-calculus-c0428
question_number: 24
question_label: Review & Preview Problem 24
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0428-q34.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The book prints the instruction once for the whole set; it is repeated in the statement so the problem stands alone. PDF page 429 is printed page 424.
- The book prints no answer key for the review problems, so the values were checked with SymPy.
duplicate_of: calc1-notes-varberg-calculus-c0428-q36
also_appeared_in:
- calc1-notes-varberg-calculus-c0428-q36
- calc1-notes-varberg-calculus-c0428-q35
---

## Problem

Evaluate the integral for the indicated values of $a$:
$$\int_0^a \frac{1}{1+x^2}\,dx, \qquad a = 1, 2, 4, 8, 16.$$

## Hint

An antiderivative of $\frac{1}{1+x^2}$ is $\arctan x$.

## Solution

$$\int_0^a \frac{dx}{1+x^2} = \left[\arctan x\right]_0^a = \arctan a.$$
For $a = 1, 2, 4, 8, 16$:

| $a$ | 1 | 2 | 4 | 8 | 16 |
| --- | --- | --- | --- | --- | --- |
| value | 0.785398 | 1.107149 | 1.325818 | 1.446441 | 1.508378 |

The values approach $\pi/2$, the value of $\int_0^\infty \frac{dx}{1+x^2}$.

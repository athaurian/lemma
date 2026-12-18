---
id: "calc1-notes-varberg-calculus-c0428-q31"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Review & Preview Problems"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 21
question_label: "Review & Preview Problem 21"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q31.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The book prints the instruction once for the whole set; it is repeated in the statement so the problem stands alone. PDF page 429 is printed page 424."
  - "The book prints no answer key for the review problems, so the values were checked with SymPy."
---

## Problem

Evaluate the integral for the indicated values of $a$:
$$\int_0^a e^{-x}\,dx, \qquad a = 1, 2, 4, 8, 16.$$

## Hint

An antiderivative of $e^{-x}$ is $-e^{-x}$.

## Solution

$$\int_0^a e^{-x}\,dx = \left[-e^{-x}\right]_0^a = \boxed{1 - e^{-a}}.$$
For $a = 1, 2, 4, 8, 16$:

| $a$ | 1 | 2 | 4 | 8 | 16 |
| --- | --- | --- | --- | --- | --- |
| value | 0.632121 | 0.864665 | 0.981684 | 0.999665 | 0.9999999 |

The values approach $1$, which is the value of the improper integral $\int_0^\infty e^{-x}\,dx$.

---
id: "calc1-notes-varberg-calculus-c0428-q32"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Review & Preview Problems"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 22
question_label: "Review & Preview Problem 22"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q32.py"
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
$$\int_0^a xe^{-x^2}\,dx, \qquad a = 1, 2, 4, 8, 16.$$

## Hint

Substitute $u = x^2$, $du = 2x\,dx$.

## Solution

With $u = x^2$, $du = 2x\,dx$, so
$$\int_0^a xe^{-x^2}\,dx = \frac{1}{2}\int_0^{a^2} e^{-u}\,du = \frac{1}{2}\left(1 - e^{-a^2}\right).$$
For $a = 1, 2, 4, 8, 16$:

| $a$ | 1 | 2 | 4 | 8 | 16 |
| --- | --- | --- | --- | --- | --- |
| value | 0.316061 | 0.490842 | 0.500000 | 0.500000 | 0.500000 |

The values approach $\boxed{1/2}$, the value of the improper integral $\int_0^\infty xe^{-x^2}\,dx$.

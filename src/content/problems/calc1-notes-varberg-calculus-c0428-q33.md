---
id: "calc1-notes-varberg-calculus-c0428-q33"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Review & Preview Problems"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 23
question_label: "Review & Preview Problem 23"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q33.py"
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
$$\int_0^a \frac{x}{1+x^2}\,dx, \qquad a = 1, 2, 4, 8, 16.$$

## Hint

Substitute $u = 1+x^2$, $du = 2x\,dx$.

## Solution

With $u = 1+x^2$, $du = 2x\,dx$,
$$\int_0^a \frac{x}{1+x^2}\,dx = \boxed{\frac{1}{2}\ln(1+a^2)}.$$
For $a = 1, 2, 4, 8, 16$:

| $a$ | 1 | 2 | 4 | 8 | 16 |
| --- | --- | --- | --- | --- | --- |
| value | 0.346574 | 0.804719 | 1.416607 | 2.087194 | 2.774538 |

The values grow without bound, since $\frac{1}{2}\ln(1+a^2)\to\infty$: the improper integral $\int_0^\infty \frac{x}{1+x^2}\,dx$ diverges.

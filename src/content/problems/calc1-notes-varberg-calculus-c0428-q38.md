---
id: "calc1-notes-varberg-calculus-c0428-q38"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Review & Preview Problems"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 28
question_label: "Review & Preview Problem 28"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q38.py"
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
$$\int_a^4 \frac{1}{x}\,dx, \qquad a = 1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{16}.$$

## Hint

An antiderivative of $1/x$ is $\ln x$. Here $a$ is the lower limit.

## Solution

$$\int_a^4 \frac{dx}{x} = \left[\ln x\right]_a^4 = \ln\frac{4}{a}.$$
For $a = 1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{16}$:

| $a$ | 1 | 1/2 | 1/4 | 1/8 | 1/16 |
| --- | --- | --- | --- | --- | --- |
| value | 1.386294 | 2.079442 | 2.772589 | 3.465736 | 4.158883 |

As $a\to 0^+$ the values grow without bound, so the improper integral $\int_0^4 \frac{dx}{x}$ diverges. Comparing with exercise 27 shows why the exponent matters: $x^{-1/2}$ is integrable at $0$ but $x^{-1}$ is not.

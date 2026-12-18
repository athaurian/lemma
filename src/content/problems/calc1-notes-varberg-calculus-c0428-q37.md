---
id: "calc1-notes-varberg-calculus-c0428-q37"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Review & Preview Problems"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 27
question_label: "Review & Preview Problem 27"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q37.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The radical sign in this exercise is a drawn glyph that the PDF text layer does not encode; the rendered page shows 1 over the square root of x, consistent with the companion exercise 28 (1/x)."
  - "The book prints the instruction once for the whole set; it is repeated in the statement so the problem stands alone. PDF page 429 is printed page 424."
  - "The book prints no answer key for the review problems, so the values were checked with SymPy."
---

## Problem

Evaluate the integral for the indicated values of $a$:
$$\int_a^4 \frac{1}{\sqrt{x}}\,dx, \qquad a = 1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{16}.$$

## Hint

Write $1/\sqrt{x} = x^{-1/2}$ and use the power rule. Here $a$ is the lower limit.

## Solution

$$\int_a^4 x^{-1/2}\,dx = \left[2\sqrt{x}\right]_a^4 = 2(2 - \sqrt{a}).$$
For $a = 1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{16}$:

| $a$ | 1 | 1/2 | 1/4 | 1/8 | 1/16 |
| --- | --- | --- | --- | --- | --- |
| value | 2 | 2.585786 | 3 | 3.292893 | 3.5 |

As $a\to 0^+$ the values approach $4$, so the improper integral $\int_0^4 x^{-1/2}\,dx$ converges (to 4).

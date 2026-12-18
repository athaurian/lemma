---
id: "calc1-notes-varberg-calculus-c0268-q215"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q215.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
audit_notes:
  - "The exact placement of the radical over the factor 2x could not be confirmed from the span dump."
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_1^4\frac{(2x-1)^3}{2x}\,dx$$

## Hint

Expand the numerator and divide term by term.

## Solution

$$\frac{(2x-1)^3}{2x} = \frac{8x^3-12x^2+6x-1}{2x} = 4x^2-6x+3-\frac{1}{2x}.$$

Therefore

$$\int_1^4\left(4x^2-6x+3-\frac{1}{2x}\right)dx = \left[\frac43 x^3-3x^2+3x-\frac12\ln x\right]_1^4 = \boxed{48-\ln 2}.$$

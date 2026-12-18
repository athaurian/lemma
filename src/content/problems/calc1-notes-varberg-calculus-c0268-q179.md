---
id: "calc1-notes-varberg-calculus-c0268-q179"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q179.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)"
---

## Problem

Use the Second Fundamental Theorem of Calculus to evaluate the definite integral.

$$\int_{1}^{4}\frac{s-8}{s^2}\,ds$$

## Hint

Split the integrand as $\frac1s-\frac{8}{s^2}$.

## Solution

$$\int_1^4\left(\frac1s-\frac{8}{s^2}\right)ds = \left[\ln s+\frac8s\right]_1^4 = (\ln 4+2)-(0+8) = \boxed{\ln 4-6}.$$

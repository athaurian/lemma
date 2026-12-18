---
id: "calc1-notes-varberg-calculus-c0268-q231"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 62
question_label: "62"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q231.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_1^3\frac{\ln x}{x}\,dx$$

Hint: Let $u = \ln x$.

## Hint

With $u = \ln x$, $du = \frac{dx}{x}$ and the limits become $0$ and $\ln 3$.

## Solution

$$\int_1^3\frac{\ln x}{x}dx = \int_0^{\ln 3}u\,du = \boxed{\frac{(\ln 3)^2}{2}}.$$

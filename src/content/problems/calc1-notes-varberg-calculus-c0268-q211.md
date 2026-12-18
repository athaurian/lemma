---
id: "calc1-notes-varberg-calculus-c0268-q211"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q211.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_1^3\frac{x^2+1}{\sqrt{x^3+3x}}\,dx$$

## Hint

Let $u = x^3+3x$, so $du = 3\left(x^2+1\right)dx$ and the limits become $4$ and $36$.

## Solution

$$\int_1^3\frac{x^2+1}{\sqrt{x^3+3x}}dx = \frac13\int_4^{36}u^{-1/2}du = \frac13\left[2\sqrt{u}\right]_4^{36} = \frac13(12-4) = \boxed{\frac83}.$$

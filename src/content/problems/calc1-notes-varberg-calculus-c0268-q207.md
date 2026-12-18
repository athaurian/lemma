---
id: "calc1-notes-varberg-calculus-c0268-q207"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q207.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_2^{10}\frac{1}{y+4}\,dy$$

## Hint

Let $u = y+4$, so the limits become $6$ and $14$.

## Solution

$$\int_2^{10}\frac{dy}{y+4} = \left[\ln(y+4)\right]_2^{10} = \ln 14-\ln 6 = \boxed{\ln\frac73}.$$

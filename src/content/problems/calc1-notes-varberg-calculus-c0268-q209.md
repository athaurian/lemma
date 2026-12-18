---
id: "calc1-notes-varberg-calculus-c0268-q209"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q209.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_1^7\frac{1}{\sqrt{2x+2}}\,dx$$

## Hint

Let $u = 2x+2$, so $dx = \frac{du}{2}$ and the limits become $4$ and $16$.

## Solution

$$\int_1^7\frac{dx}{\sqrt{2x+2}} = \frac12\int_4^{16}u^{-1/2}du = \frac12\left[2\sqrt{u}\right]_4^{16} = \frac12(8-4) = \boxed{2}.$$

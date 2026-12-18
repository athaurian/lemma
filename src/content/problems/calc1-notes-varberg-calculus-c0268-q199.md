---
id: "calc1-notes-varberg-calculus-c0268-q199"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q199.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)"
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int x^6\left(7x^7+\pi\right)^8\sinh\left[\left(7x^7+\pi\right)^9\right]dx$$

## Hint

Let $u = \left(7x^7+\pi\right)^9$. Then $du = 441x^6\left(7x^7+\pi\right)^8dx$.

## Solution

$$\int x^6\left(7x^7+\pi\right)^8\sinh(u)\,dx = \frac{1}{441}\int\sinh u\,du = \boxed{\frac{1}{441}\cosh\left[\left(7x^7+\pi\right)^9\right]+C}.$$

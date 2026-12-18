---
id: "calc1-notes-varberg-calculus-c0268-q229"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 60
question_label: "60"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q229.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_{-1}^{1}x^2\cosh\left(x^3\right)dx$$

## Hint

Let $u = x^3$, so $du = 3x^2dx$.

## Solution

$$\int_{-1}^{1}x^2\cosh\left(x^3\right)dx = \frac13\int_{-1}^{1}\cosh u\,du = \frac13\left[\sinh u\right]_{-1}^{1} = \boxed{\frac23\sinh 1}.$$

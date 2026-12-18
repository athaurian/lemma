---
id: "calc1-notes-varberg-calculus-c0268-q221"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 52
question_label: "52"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q221.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_0^{\pi}x^4\cos\left(2x^5\right)dx$$

## Hint

Let $u = 2x^5$, so $du = 10x^4dx$.

## Solution

$$\int_0^{\pi}x^4\cos\left(2x^5\right)dx = \frac{1}{10}\int_0^{2\pi^5}\cos u\,du = \frac{1}{10}\left[\sin u\right]_0^{2\pi^5} = \boxed{\frac{\sin\left(2\pi^5\right)}{10}}.$$

---
id: "calc1-notes-varberg-calculus-c0268-q219"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 50
question_label: "50"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q219.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_0^{1/2}\sin(2\pi x)\,dx$$

## Hint

Let $u = 2\pi x$, so $dx = \frac{du}{2\pi}$.

## Solution

$$\int_0^{1/2}\sin(2\pi x)\,dx = \frac{1}{2\pi}\int_0^{\pi}\sin u\,du = \frac{1}{2\pi}\left[-\cos u\right]_0^{\pi} = \frac{2}{2\pi} = \boxed{\frac1\pi}.$$

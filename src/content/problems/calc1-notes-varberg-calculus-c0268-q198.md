---
id: "calc1-notes-varberg-calculus-c0268-q198"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int x^2\left(x^3+5\right)^8\exp\left[\left(x^3+5\right)^9\right]dx$$

## Hint

Let $u = \left(x^3+5\right)^9$. Then $du = 27x^2\left(x^3+5\right)^8dx$.

## Solution

With $u = \left(x^3+5\right)^9$,

$$\int x^2\left(x^3+5\right)^8 e^{u}dx = \frac{1}{27}\int e^u\,du = \boxed{\frac{1}{27}\exp\left[\left(x^3+5\right)^9\right]+C}.$$

## Rubric Notes

Official answer key: $\frac{1}{27}\exp\left[\left(x^3+5\right)^9\right]+C$.

---
id: "calc1-notes-varberg-calculus-c0268-q226"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 57
question_label: "57"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_0^1 x\cos^3\left(x^2\right)\sin\left(x^2\right)dx$$

## Hint

Let $u = \cos\left(x^2\right)$, so $du = -2x\sin\left(x^2\right)dx$.

## Solution

With $u = \cos\left(x^2\right)$, the limits become $1$ and $\cos 1$:

$$\int_0^1 x\cos^3\left(x^2\right)\sin\left(x^2\right)dx = -\frac12\int_1^{\cos 1}u^3du = \frac12\cdot\frac{1-\cos^4 1}{4} = \boxed{\frac{1-\cos^4 1}{8}}.$$

## Rubric Notes

Official answer key: $\frac{1-\cos^4 1}{8}$.

---
id: "calc1-notes-varberg-calculus-c0268-q190"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int x\sqrt{x^2+4}\,dx$$

## Hint

Let $u = x^2+4$, so $du = 2x\,dx$.

## Solution

With $u = x^2+4$ and $x\,dx = \frac{du}{2}$,

$$\int x\sqrt{x^2+4}\,dx = \frac12\int u^{1/2}\,du = \frac12\cdot\frac23 u^{3/2}+C = \boxed{\frac13\left(x^2+4\right)^{3/2}+C}.$$

## Rubric Notes

Official answer key: $\frac13\left(x^2+4\right)^{3/2}+C$.

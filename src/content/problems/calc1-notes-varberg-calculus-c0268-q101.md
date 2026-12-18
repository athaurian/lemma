---
id: "calc1-notes-varberg-calculus-c0268-q101"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 285 / book p. 280)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Using a computer algebra system, evaluate the 10-subinterval Riemann sums using left end point, right end point, and midpoint evaluations.

$$\int_{0}^{2}\left(x^3+1\right)dx$$

## Hint

With $n = 10$ and $\Delta x = 0.2$, evaluate $f$ at $0, 0.2, \dots, 1.8$ (left), $0.2, \dots, 2$ (right) and $0.1, 0.3, \dots, 1.9$ (midpoint).

## Solution

With $f(x) = x^3+1$ and $\Delta x = 0.2$:

Left: $0.2\left(\sum_{i=0}^{9}(0.2i)^3+10\right) = 0.2(0.008\cdot 2025+10) = \boxed{5.24}$.

Right: $0.2\left(\sum_{i=1}^{10}(0.2i)^3+10\right) = 0.2(0.008\cdot 3025+10) = \boxed{6.84}$.

Midpoint: $0.2\sum_{i=0}^{9}\left((0.1+0.2i)^3+1\right) = \boxed{5.98}$.

## Rubric Notes

Official answer key: Left $5.24$, Right $6.84$, Midpoint $5.98$.

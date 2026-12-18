---
id: "calc1-notes-varberg-calculus-c0268-q103"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 37
question_label: "37"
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

$$\int_{0}^{1}\cos x\,dx$$

## Hint

With $n = 10$ and $\Delta x = 0.1$, evaluate $\cos$ at the left, right and midpoint points of each subinterval.

## Solution

With $\Delta x = 0.1$:

Left: $0.1\displaystyle\sum_{i=0}^{9}\cos(0.1i) \approx \boxed{0.8638}$.

Right: $0.1\displaystyle\sum_{i=1}^{10}\cos(0.1i) \approx \boxed{0.8178}$.

Midpoint: $0.1\displaystyle\sum_{i=0}^{9}\cos(0.05+0.1i) \approx \boxed{0.8418}$.

The exact value is $\sin 1 \approx 0.8415$, so the midpoint sum is the most accurate.

## Rubric Notes

Official answer key: Left $0.8638$, Right $0.8178$, Midpoint $0.8418$.

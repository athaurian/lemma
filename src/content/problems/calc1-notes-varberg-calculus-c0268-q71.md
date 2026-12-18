---
id: "calc1-notes-varberg-calculus-c0268-q71"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Calculate the Riemann sum $\sum_{i=1}^{n} f(x_i)\Delta x_i$ for the given data.

$$f(x) = \frac{x^2}{2}+x$$

$[-2,2]$ is divided into eight equal subintervals, $x_i$ is the midpoint.

## Hint

With eight subintervals of $[-2,2]$, $\Delta x = \frac12$ and the midpoints are $-1.75, -1.25, \dots, 1.75$.

## Solution

The midpoints are $-1.75, -1.25, -0.75, -0.25, 0.25, 0.75, 1.25, 1.75$ and $\Delta x = \frac12$. For $f(x) = \frac{x^2}{2}+x$ the values are

$$-0.21875,\ -0.46875,\ -0.46875,\ -0.21875,\ 0.28125,\ 1.03125,\ 2.03125,\ 3.28125.$$

Their sum is $5.25$, so the Riemann sum is $\frac12\cdot 5.25 = \boxed{2.625}$.

## Rubric Notes

Official answer key: $2.625$.

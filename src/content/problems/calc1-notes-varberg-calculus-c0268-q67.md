---
id: "calc1-notes-varberg-calculus-c0268-q67"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 1
question_label: "1"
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
audit_notes:
  - "The figure is a vector drawing and is not reproduced. Its partition and sample points were read from the drawing geometry and the printed labels."
---

## Problem

In Problems 1 and 2, calculate the Riemann sum suggested by each figure.

The figure graphs $y = f(x) = -x^2+4x$ with three shaded rectangles.

## Hint

Read the subinterval widths from the partition and the heights from the function at the sample points.

## Solution

From the figure the partition is $1 < 2.5 < 3.5 < 5$, with sample points $x_1 = 2$, $x_2 = 3$ and $x_3 = 4.5$ and widths $\Delta x_1 = 1.5$, $\Delta x_2 = 1$, $\Delta x_3 = 1.5$. Since $f(x) = -x^2+4x$,

$$f(2) = 4,\qquad f(3) = 3,\qquad f(4.5) = -2.25.$$

The Riemann sum is

$$\sum_{i=1}^{3} f(x_i)\Delta x_i = 4\cdot 1.5 + 3\cdot 1 + (-2.25)\cdot 1.5 = 6+3-3.375 = \boxed{5.625}.$$

## Rubric Notes

Official answer key: $5.625$.

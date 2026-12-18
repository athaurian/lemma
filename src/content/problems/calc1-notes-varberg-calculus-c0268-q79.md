---
id: "calc1-notes-varberg-calculus-c0268-q79"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 13
question_label: "13"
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

Evaluate the definite integral using the definition, as in Examples 3 and 4.

$$\int_{-2}^{1}(2x+\pi)\,dx$$

Hint: Use $\bar{x}_i = -2+\frac{3i}{n}$.

## Hint

Substitute the sample points into the sum and let $n \to \infty$.

## Solution

With $\Delta x = \frac3n$ and $\bar{x}_i = -2+\frac{3i}{n}$,

$$R_n = \sum_{i=1}^{n}\left(2\bar{x}_i+\pi\right)\frac3n = \frac3n\left[2\sum_{i=1}^{n}\bar{x}_i+n\pi\right].$$

Since $\sum \bar{x}_i = -2n+\frac{3}{n}\cdot\frac{n(n+1)}{2} = -2n+\frac{3(n+1)}{2}$,

$$R_n = 3\left[-4+\frac{3(n+1)}{n}+\pi\right] \to 3(-4+3+\pi) = \boxed{3\pi-3}.$$

## Rubric Notes

Official answer key: $3\pi-3$.

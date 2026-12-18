---
id: "calc1-notes-varberg-calculus-c0268-q77"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 11
question_label: "11"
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

$$\int_{0}^{2}(x+1)\,dx$$

Hint: Use $\bar{x}_i = \frac{2i}{n}$.

## Hint

Form the right-endpoint sum, use $\sum i = \frac{n(n+1)}{2}$, and let $n \to \infty$.

## Solution

With $\Delta x = \frac2n$ and $\bar{x}_i = \frac{2i}{n}$,

$$R_n = \sum_{i=1}^{n}\left(\frac{2i}{n}+1\right)\frac2n = \frac{4}{n^2}\cdot\frac{n(n+1)}{2}+2 = \frac{2(n+1)}{n}+2.$$

As $n \to \infty$, $R_n \to 2+2 = 4$, so $\int_0^2 (x+1)\,dx = \boxed{4}$.

## Rubric Notes

Official answer key: $4$.

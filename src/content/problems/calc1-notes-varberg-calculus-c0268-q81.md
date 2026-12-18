---
id: "calc1-notes-varberg-calculus-c0268-q81"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 15
question_label: "15"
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

$$\int_{0}^{5}(x+1)\,dx$$

## Hint

Use right endpoints $\bar{x}_i = \frac{5i}{n}$.

## Solution

With $\Delta x = \frac5n$ and $\bar{x}_i = \frac{5i}{n}$,

$$R_n = \sum_{i=1}^{n}\left(\frac{5i}{n}+1\right)\frac5n = \frac{25}{n^2}\cdot\frac{n(n+1)}{2}+5.$$

As $n \to \infty$, $R_n \to \frac{25}{2}+5 = \boxed{\frac{35}{2}}$.

## Rubric Notes

Official answer key: $\frac{35}{2}$.

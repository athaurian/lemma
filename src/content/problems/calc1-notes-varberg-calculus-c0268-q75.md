---
id: "calc1-notes-varberg-calculus-c0268-q75"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Use the given values of $a$ and $b$ and express the given limit as a definite integral.

$$\lim_{\|P\| \to 0}\sum_{i=1}^{n}\frac{\bar{x}_i^2}{1+\bar{x}_i}\Delta x_i,\quad a = -1,\ b = 1$$

## Hint

The sampled function is $\frac{x^2}{1+x}$.

## Solution

The sums are Riemann sums for $f(x) = \frac{x^2}{1+x}$ on $[-1,1]$, so

$$\lim_{\|P\| \to 0}\sum_{i=1}^{n}\frac{\bar{x}_i^2}{1+\bar{x}_i}\Delta x_i = \boxed{\int_{-1}^{1}\frac{x^2}{1+x}\,dx}.$$

## Rubric Notes

Official answer key: $\int_{-1}^{1}\frac{x^2}{1+x}\,dx$.

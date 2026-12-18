---
id: "calc1-notes-varberg-calculus-c0268-q41"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Generalize the result of Problems 39 and 40 to the case of $m$ rows of $n$ oranges.

## Hint

Layer $k$ from the top has $k$ rows of $k+(n-m)$ oranges.

## Solution

The bottom layer has $m$ rows of $n$ oranges, so counting from the top, layer $k$ has $k$ rows of $k+(n-m)$ oranges. The total is

$$\sum_{k=1}^{m} k\left(k+n-m\right) = \sum_{k=1}^{m} k^2 + (n-m)\sum_{k=1}^{m} k = \frac{m(m+1)(2m+1)}{6} + \frac{(n-m)m(m+1)}{2}.$$

Factoring $\frac{m(m+1)}{6}\left[(2m+1)+3(n-m)\right]$ gives

$$S = \boxed{\frac{m(m+1)(3n-m+1)}{6}}.$$

For Problem 39, $m = 10$ and $n = 16$ give $715$. For Problem 40, $m = 50$ and $n = 60$ give $55{,}675$.

## Rubric Notes

Official answer key: $\frac{m(m+1)(3n-m+1)}{6}$.

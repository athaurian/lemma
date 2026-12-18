---
id: "calc1-notes-varberg-calculus-c0268-q37"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Let $x_1, x_2, \dots, x_n$ be any real numbers. Find the value of $c$ that minimizes $\sum_{i=1}^{n}\left(x_i-c\right)^2$.

## Hint

Differentiate with respect to $c$ and set the derivative to zero.

## Solution

Let $F(c) = \sum_{i=1}^{n}(x_i-c)^2$. Then

$$F'(c) = -2\sum_{i=1}^{n}(x_i-c) = -2\left(\sum_{i=1}^{n} x_i - nc\right).$$

Setting $F'(c) = 0$ gives $c = \frac1n\sum_{i=1}^{n} x_i = \boxed{\bar{x}}$. Since $F''(c) = 2n > 0$, this critical point is a minimum.

## Rubric Notes

Official answer key: $c = \bar{x}$.

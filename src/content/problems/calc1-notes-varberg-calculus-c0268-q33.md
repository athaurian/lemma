---
id: "calc1-notes-varberg-calculus-c0268-q33"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 33
question_label: "33"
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

In statistics we define the mean $\bar{x}$ and the variance $s^2$ of a sequence of numbers $x_1, x_2, \dots, x_n$ by

$$\bar{x} = \frac1n\sum_{i=1}^{n} x_i, \qquad s^2 = \frac1n\sum_{i=1}^{n}\left(x_i-\bar{x}\right)^2.$$

Find $\bar{x}$ and $s^2$ for the sequence of numbers $2, 5, 7, 8, 9, 10, 14$.

## Hint

Compute the mean first, then average the squared deviations from it.

## Solution

$$\bar{x} = \frac{2+5+7+8+9+10+14}{7} = \boxed{\frac{55}{7} \approx 7.86}.$$

The deviations from $\frac{55}{7}$ are $-\frac{41}{7}, -\frac{20}{7}, -\frac{6}{7}, \frac{1}{7}, \frac{8}{7}, \frac{15}{7}, \frac{43}{7}$, with squares summing to $\frac{1681+400+36+1+64+225+1849}{49} = \frac{4256}{49}$. Therefore

$$s^2 = \frac{4256}{49\cdot 7} = \boxed{\frac{608}{49} \approx 12.41}.$$

## Rubric Notes

Official answer key: $\bar{x} = \frac{55}{7} \approx 7.86$, $s^2 \approx 12.41$.

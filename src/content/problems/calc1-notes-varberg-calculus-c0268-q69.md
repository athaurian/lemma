---
id: "calc1-notes-varberg-calculus-c0268-q69"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 3
question_label: "3"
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

$$f(x) = x-1,\quad P: 3 < 3.75 < 4.25 < 5.5 < 6 < 7,\quad x_1 = 3,\ x_2 = 4,\ x_3 = 4.75,\ x_4 = 6,\ x_5 = 6.5$$

## Hint

The widths are the gaps between consecutive partition points, and each height is $f$ at the sample point in that subinterval.

## Solution

The widths are $0.75, 0.5, 1.25, 0.5, 1$. Since $f(x) = x-1$, the sample-point values are $2, 3, 3.75, 5, 5.5$. Therefore

$$\sum_{i=1}^{5} f(x_i)\Delta x_i = 2(0.75)+3(0.5)+3.75(1.25)+5(0.5)+5.5(1) = 1.5+1.5+4.6875+2.5+5.5 = \boxed{15.6875}.$$

## Rubric Notes

Official answer key: $15.6875$.

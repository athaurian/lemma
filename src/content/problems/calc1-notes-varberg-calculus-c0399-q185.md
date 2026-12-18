---
id: "calc1-notes-varberg-calculus-c0399-q185"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.8"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-8"
question_number: 18
question_label: "18"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that the function $f(x,y)$ depends only on $x$. The differential equation $y^{\prime} = f(x,y)$ can then be written as $y^{\prime} = f(x)$, $y(x_0) = 0$. Explain how to apply Euler's Method to this differential equation if $y_0 = 0$.

## Hint

One Euler step is $y_{n+1} = y_n + h f(x_n)$.

## Solution

Since $y_0 = 0$, Euler\'s Method gives $y_1 = hf(x_0)$, $y_2 = y_1+hf(x_1) = h[f(x_0)+f(x_1)]$, and in general $y_N = h\sum_{k=0}^{N-1} f(x_k)$ with $x_k = x_0+kh$: the Euler approximation is exactly the left-endpoint Riemann sum for $\int_{x_0}^{x_N}f(x)dx$.

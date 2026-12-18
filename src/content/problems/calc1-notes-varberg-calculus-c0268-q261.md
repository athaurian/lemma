---
id: "calc1-notes-varberg-calculus-c0268-q261"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q261.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)"
---

## Problem

Find the average value of the function on the given interval.

$$f(x) = \cosh(2x),\quad [-2,2]$$

## Hint

The average value is $\frac14\int_{-2}^{2}\cosh(2x)dx$, and $\cosh$ is even.

## Solution

$$\frac14\int_{-2}^{2}\cosh(2x)dx = \frac14\left[\frac{\sinh(2x)}{2}\right]_{-2}^{2} = \boxed{\frac14\sinh 4}.$$

---
id: "calc1-notes-varberg-calculus-c0268-q257"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q257.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)"
---

## Problem

Find the average value of the function on the given interval.

$$f(x) = x+|x|,\quad [-3,2]$$

## Hint

On $[-3,0]$ the function is $0$, and on $[0,2]$ it is $2x$.

## Solution

$$\frac{1}{5}\int_{-3}^{2}\left(x+|x|\right)dx = \frac15\left[0+\int_0^2 2x\,dx\right] = \frac15\cdot 4 = \boxed{\frac45}.$$

---
id: "calc1-notes-varberg-calculus-c0268-q72"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q72.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)"
---

## Problem

Calculate the Riemann sum $\sum_{i=1}^{n} f(x_i)\Delta x_i$ for the given data.

$$f(x) = 4x^3+1$$

$[0,3]$ is divided into six equal subintervals, $x_i$ is the right end point.

## Hint

$\Delta x = \frac12$ and the right endpoints are $\frac12, 1, \frac32, 2, \frac52, 3$.

## Solution

With $\Delta x = \frac12$ and right endpoints $x_i = \frac{i}{2}$,

$$\sum_{i=1}^{6}\left[4\left(\frac{i}{2}\right)^3+1\right]\frac12 = \frac12\left(4\cdot\frac{\sum_{i=1}^{6} i^3}{8}+6\right) = \frac12\left(\frac{441}{2}+6\right) = \frac12\cdot\frac{453}{2} = \frac{453}{4} = \boxed{113.25}.$$

---
id: "calc1-notes-varberg-calculus-c0366-q31"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 31
question_label: "6.6 Exercise 31"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q31.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the centroid of the region bounded by $y = e^{-x}$, $x = 0$, $x = 2$, and $y = 0$. Hint: Use the fact that
$$
\int x e^{-x}\,dx = -xe^{-x} - e^{-x} + C.
$$

## Hint

Compute $A = \int_0^2 e^{-x}dx$, $\bar{x} = \frac{1}{A}\int_0^2 xe^{-x}dx$, and $\bar{y} = \frac{1}{2A}\int_0^2 e^{-2x}dx$.

## Solution

The area is
$$
A = \int_0^2 e^{-x}\,dx = 1 - e^{-2}.
$$
Using the hint,
$$
\int_0^2 x e^{-x}\,dx = \left[-(x+1)e^{-x}\right]_0^2 = 1 - 3e^{-2},
$$
and
$$
\frac{1}{2}\int_0^2 e^{-2x}\,dx = \frac{1}{4}(1 - e^{-4}).
$$
Hence
$$
\bar{x} = \frac{1 - 3e^{-2}}{1 - e^{-2}} = \frac{e^2 - 3}{e^2 - 1} \approx 0.687, \qquad
\bar{y} = \frac{1 - e^{-4}}{4(1 - e^{-2})} = \frac{1 + e^2}{4e^2} \approx 0.284.
$$
The centroid is $\boxed{\left(\frac{e^2-3}{e^2-1}, \frac{e^2+1}{4e^2}\right)}$.

---
id: "calc1-notes-varberg-calculus-c0366-q32"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 32
question_label: "6.6 Exercise 32"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q32.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the centroid of the region below the curve $y = 1/x$ and above the $x$-axis for $1 \le x \le 4$.

## Hint

$A = \int_1^4 \frac{dx}{x} = \ln 4$; then integrate $x\cdot\frac{1}{x} = 1$ and $\frac{1}{2}\cdot\frac{1}{x^2}$.

## Solution

The area is
$$
A = \int_1^4 \frac{dx}{x} = \ln 4 = 2\ln 2.
$$
Then
$$
\bar{x} = \frac{1}{A}\int_1^4 x\cdot\frac{1}{x}\,dx = \frac{3}{\ln 4}, \qquad
\bar{y} = \frac{1}{A}\int_1^4 \frac{1}{2x^2}\,dx = \frac{1}{A}\cdot\frac{1}{2}\left(1 - \frac{1}{4}\right) = \frac{3}{8\ln 4}.
$$
The centroid is $\boxed{\left(\frac{3}{\ln 4}, \frac{3}{8\ln 4}\right)} \approx (2.16, 0.27)$.

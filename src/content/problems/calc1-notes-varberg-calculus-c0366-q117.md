---
id: "calc1-notes-varberg-calculus-c0366-q117"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 15
question_label: "6.8 Sample Test 15"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q117.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the length of the arc of the curve $y = \frac{x^3}{3} + \frac{1}{4x}$ from $x = 1$ to $x = 3$.

## Hint

$y' = x^2-\frac{1}{4x^2}$, and $1+(y')^2 = \left(x^2+\frac{1}{4x^2}\right)^2$.

## Solution

Differentiate:
$$y' = x^2-\frac{1}{4x^2} \implies 1+(y')^2 = 1+x^4-\frac{1}{2}+\frac{1}{16x^4} = \left(x^2+\frac{1}{4x^2}\right)^2.$$
Hence
$$L = \int_1^3 \left(x^2+\frac{1}{4x^2}\right)dx = \left[\frac{x^3}{3}-\frac{1}{4x}\right]_1^3 = \left(9-\frac{1}{12}\right)-\left(\frac{1}{3}-\frac{1}{4}\right) = \boxed{\frac{53}{6}}.$$

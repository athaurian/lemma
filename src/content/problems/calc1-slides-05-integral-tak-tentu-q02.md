---
id: "calc1-slides-05-integral-tak-tentu-q02"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 05 Integral Tak Tentu"
paper_slug: "calc1-slides-05-integral-tak-tentu"
question_number: 2
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-05-integral-tak-tentu-q02.py"
source_files:
  - "calc_01/slides/05_integral_tak_tentu.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide's final line writes F'(x) where it means F(x). This entry uses the correct notation."
---

## Problem

Carilah anti turunan umum dari $f(x) = x^2$ pada $(-\infty, \infty)$.

## Hint

The derivative of $x^3$ is $3x^2$, so divide by $3$ to cancel the factor.

## Solution

The function $F(x) = x^3$ does not work, since its derivative is $3x^2$. But this suggests

$$F(x) = \frac{1}{3}x^3, \qquad F'(x) = \frac{1}{3}\cdot 3x^2 = x^2.$$

The general antiderivative of $f(x) = x^2$ is

$$F(x) = \boxed{\frac{1}{3}x^3 + C},$$

where $C$ is an arbitrary constant.

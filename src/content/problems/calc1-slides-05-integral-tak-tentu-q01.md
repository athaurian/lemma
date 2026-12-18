---
id: "calc1-slides-05-integral-tak-tentu-q01"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 05 Integral Tak Tentu"
paper_slug: "calc1-slides-05-integral-tak-tentu"
question_number: 1
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-05-integral-tak-tentu-q01.py"
source_files:
  - "calc_01/slides/05_integral_tak_tentu.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Carilah suatu anti turunan fungsi $f(x) = 4x^3$ pada $(-\infty, \infty)$.

## Hint

Look for a function whose derivative is $4x^3$. The power rule for derivatives suggests a fourth power.

## Solution

Since

$$\frac{d}{dx}\left(x^4\right) = 4x^3,$$

one antiderivative is $F(x) = x^4$. For any constant $C$,

$$\frac{d}{dx}\left(x^4 + C\right) = 4x^3,$$

so the antiderivatives of $f(x) = 4x^3$ are $F(x) = \boxed{x^4 + C}$. Every antiderivative on $(-\infty, \infty)$ has this form because two functions with the same derivative differ by a constant.

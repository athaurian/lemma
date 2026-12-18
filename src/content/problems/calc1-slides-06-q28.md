---
id: "calc1-slides-06-q28"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 28
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q28.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 47)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int \frac{x}{(x-3)^2}\,dx$$

## Hint

For the repeated linear factor, write $\dfrac{x}{(x-3)^2} = \dfrac{A}{x-3}+\dfrac{B}{(x-3)^2}$.

## Solution

Set

$$\frac{x}{(x-3)^2} = \frac{A}{x-3}+\frac{B}{(x-3)^2},$$

so $x = A(x-3)+B$. Substituting $x = 3$ yields $B = 3$, and substituting $x = 0$ yields $0 = -3A+3$, so $A = 1$. Then

$$\int\frac{x}{(x-3)^2}\,dx = \int\frac{dx}{x-3}+3\int\frac{dx}{(x-3)^2} = \boxed{\ln|x-3|-\frac{3}{x-3}+C}.$$

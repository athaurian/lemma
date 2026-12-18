---
id: "calc1-notes-varberg-calculus-c0329-q99"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 6
question_label: "6.4 Exercise 6"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q99.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$30xy^3 - y^8 = 15$ between $y = 1$ and $y = 3$.

## Hint

Solve for $x = \frac{y^5}{30} + \frac{1}{2y^3}$; then $1 + (dx/dy)^2 = \left(\frac{y^4}{6} + \frac{3}{2y^4}\right)^2$.

## Solution

Solve for $x$: $x = \frac{15 + y^8}{30y^3} = \frac{y^5}{30} + \frac{1}{2y^3}$. Then
$$
\frac{dx}{dy} = \frac{y^4}{6} - \frac{3}{2y^4},
$$
$$
1 + \left(\frac{dx}{dy}\right)^2 = 1 + \frac{y^8}{36} - \frac12 + \frac{9}{4y^8}
= \frac{y^8}{36} + \frac12 + \frac{9}{4y^8} = \left(\frac{y^4}{6} + \frac{3}{2y^4}\right)^2.
$$
Both terms are positive on $[1,3]$, so
$$
L = \int_1^3\left(\frac{y^4}{6} + \frac{3}{2y^4}\right)dy
= \left[\frac{y^5}{30} - \frac{1}{2y^3}\right]_1^3
= \left(\frac{81}{10} - \frac{1}{54}\right) - \left(\frac{1}{30} - \frac12\right)
= \boxed{\frac{1154}{135}} \approx 8.55.
$$

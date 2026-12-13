---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q03"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "other"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 3
question_label: "Contoh (p. 7)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q03.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int (2x+1)e^{x^2+x}\,dx$$

## Hint

The factor $2x+1$ is exactly the derivative of the exponent $x^2+x$.

## Solution

Let $u = x^2+x$. Then $du = (2x+1)\,dx$, and the whole integrand is $e^u\,du$:

$$\int (2x+1)e^{x^2+x}\,dx = \int e^u\,du = e^u + C = \boxed{e^{x^2+x} + C}.$$

Indeed, $\dfrac{d}{dx}e^{x^2+x} = (2x+1)e^{x^2+x}$, which is the integrand.

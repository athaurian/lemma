---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q12"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 12
question_label: "Latihan 4 (p. 10)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q12.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \frac{x}{\cos^2(x^2)}\,dx$$

## Hint

Since $\dfrac{1}{\cos^2(x^2)} = \sec^2(x^2)$, substitute $u = x^2$.

## Solution

Rewrite the integrand as $x\sec^2(x^2)$ and let $u = x^2$, $du = 2x\,dx$:

$$\int \frac{x}{\cos^2(x^2)}\,dx = \frac{1}{2}\int \sec^2 u\,du = \frac{1}{2}\tan u + C = \boxed{\frac{1}{2}\tan(x^2) + C}.$$

Indeed, $\dfrac{d}{dx}\left(\dfrac{1}{2}\tan(x^2)\right) = \dfrac{1}{2}\sec^2(x^2)\cdot 2x = \dfrac{x}{\cos^2(x^2)}$, which is the integrand.

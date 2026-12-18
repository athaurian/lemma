---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q29"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 29
question_label: "Kelas A, Soal 2"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q29.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The exponent is stacked as -3 over 2 with a vector-drawn fraction bar between the digits at y 132.2, so it reads as -3/2."
---

## Problem

$$\int \sin^{-3/2}(x)\cos^3(x)\,dx$$

## Hint

Substitute $u = \sin x$ and rewrite $\cos^3 x\,dx$ as $(1-u^2)\,du$.

## Solution

Let $u = \sin x$, so $du = \cos x\,dx$ and $\cos^3 x\,dx = \cos^2 x\cos x\,dx = (1-u^2)\,du$. The integral becomes

$$\int (1-u^2)u^{-3/2}\,du = \int \left(u^{-3/2} - u^{1/2}\right)du = -2u^{-1/2} - \frac{2}{3}u^{3/2} + C.$$

Substituting back,

$$\int \sin^{-3/2}(x)\cos^3(x)\,dx = \boxed{-\frac{2}{\sqrt{\sin x}} - \frac{2}{3}\sin^{3/2}x + C}.$$

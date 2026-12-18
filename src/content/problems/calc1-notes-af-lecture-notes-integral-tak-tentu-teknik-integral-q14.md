---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q14"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 14
question_label: "Latihan 6 (p. 10)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q14.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \csc^2 x\cot^{7/2} x\,dx$$

## Hint

Substitute $u = \cot x$. Then $du = -\csc^2 x\,dx$.

## Solution

Let $u = \cot x$. Then $du = -\csc^2 x\,dx$, so $\csc^2 x\,dx = -du$:

$$\int \csc^2 x\cot^{7/2} x\,dx = -\int u^{7/2}\,du = -\frac{2}{9}u^{9/2} + C = \boxed{-\frac{2}{9}\cot^{9/2} x + C}.$$

Indeed, $\dfrac{d}{dx}\left(-\dfrac{2}{9}\cot^{9/2}x\right) = -\dfrac{2}{9}\cdot\dfrac{9}{2}\cot^{7/2}x\cdot(-\csc^2 x) = \csc^2 x\cot^{7/2}x$, which is the integrand.

---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q10"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "other"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 10
question_label: "Latihan 2 (p. 10)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q10.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \frac{6e^x}{\sqrt{1-e^x}}\,dx$$

## Hint

Substitute $u = 1-e^x$. Then $du = -e^x\,dx$.

## Solution

Let $u = 1-e^x$. Then $du = -e^x\,dx$, so $e^x\,dx = -du$:

$$\int \frac{6e^x}{\sqrt{1-e^x}}\,dx = -6\int u^{-1/2}\,du = -6\cdot 2u^{1/2} + C = \boxed{-12\sqrt{1-e^x} + C}.$$

Indeed, $\dfrac{d}{dx}\left(-12\sqrt{1-e^x}\right) = -12\cdot\dfrac{-e^x}{2\sqrt{1-e^x}} = \dfrac{6e^x}{\sqrt{1-e^x}}$, which is the integrand.

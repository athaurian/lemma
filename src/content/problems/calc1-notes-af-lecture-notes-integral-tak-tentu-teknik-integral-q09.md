---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q09"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "other"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 9
question_label: "Latihan 1 (p. 10)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q09.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \sin x\sqrt{1+\cos x}\,dx$$

## Hint

Substitute $u = 1+\cos x$. Then $du = -\sin x\,dx$.

## Solution

Let $u = 1+\cos x$. Then $du = -\sin x\,dx$, so $\sin x\,dx = -du$:

$$\int \sin x\sqrt{1+\cos x}\,dx = -\int u^{1/2}\,du = -\frac{2}{3}u^{3/2} + C = \boxed{-\frac{2}{3}(1+\cos x)^{3/2} + C}.$$

Indeed, $\dfrac{d}{dx}\left[-\dfrac{2}{3}(1+\cos x)^{3/2}\right] = -\dfrac{2}{3}\cdot\dfrac{3}{2}(1+\cos x)^{1/2}(-\sin x) = \sin x\sqrt{1+\cos x}$, which is the integrand.

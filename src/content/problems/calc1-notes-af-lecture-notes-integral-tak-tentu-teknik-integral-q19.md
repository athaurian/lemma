---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q19"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "other"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 19
question_label: "Kelas A, Soal 1"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q19.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \cos^2(3x)\,dx$$

## Hint

Use the half-angle identity $\cos^2\theta = \dfrac{1+\cos(2\theta)}{2}$ with $\theta = 3x$.

## Solution

With $\theta = 3x$, use $\cos^2\theta = \dfrac{1+\cos 2\theta}{2}$:

$$\int \cos^2(3x)\,dx = \int \frac{1+\cos(6x)}{2}\,dx = \frac{1}{2}x + \frac{1}{2}\cdot\frac{\sin(6x)}{6} + C = \boxed{\frac{x}{2} + \frac{\sin(6x)}{12} + C}.$$

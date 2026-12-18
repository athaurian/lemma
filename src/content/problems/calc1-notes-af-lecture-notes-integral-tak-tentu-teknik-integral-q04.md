---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q04"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 4
question_label: "Contoh 1 (p. 8)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q04.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \frac{2e^{1/x}}{x^2}\,dx$$

## Hint

Substitute $u = \dfrac{1}{x}$, so the remaining factor $\dfrac{dx}{x^2}$ becomes $-du$.

## Solution

Let $u = \dfrac{1}{x}$. Then $du = -\dfrac{dx}{x^2}$, so $\dfrac{dx}{x^2} = -du$:

$$\int \frac{2e^{1/x}}{x^2}\,dx = 2\int e^u(-du) = -2e^u + C = \boxed{-2e^{1/x} + C}.$$

Indeed, $\dfrac{d}{dx}\left(-2e^{1/x}\right) = -2e^{1/x}\cdot\left(-\dfrac{1}{x^2}\right) = \dfrac{2e^{1/x}}{x^2}$, which is the integrand.

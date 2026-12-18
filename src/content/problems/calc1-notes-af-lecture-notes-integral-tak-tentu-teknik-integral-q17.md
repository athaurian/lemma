---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q17"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 17
question_label: "Latihan 2 (p. 12)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q17.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int x^4\ln x\,dx$$

## Hint

Integrate by parts with $u = \ln x$ and $dv = x^4\,dx$.

## Solution

Integrate by parts with $u = \ln x$, $dv = x^4\,dx$, so $du = \dfrac{dx}{x}$ and $v = \dfrac{x^5}{5}$:

$$\int x^4\ln x\,dx = \frac{x^5}{5}\ln x - \frac{1}{5}\int x^4\,dx = \boxed{\frac{x^5}{5}\ln x - \frac{x^5}{25} + C}.$$

Indeed, $\dfrac{d}{dx}\left(\dfrac{x^5}{5}\ln x - \dfrac{x^5}{25}\right) = x^4\ln x + \dfrac{x^4}{5} - \dfrac{x^4}{5} = x^4\ln x$, which is the integrand.

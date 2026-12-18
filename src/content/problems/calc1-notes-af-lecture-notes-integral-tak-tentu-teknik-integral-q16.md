---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q16
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: notes
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 16
question_label: Latihan 1 (p. 12)
points: null
language: id
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q16.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 12)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q22
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q22
---

## Problem

$$\int x e^x\,dx$$

## Hint

Integrate by parts with $u = x$ and $dv = e^x\,dx$.

## Solution

Integrate by parts with $u = x$, $dv = e^x\,dx$, so $du = dx$ and $v = e^x$:

$$\int x e^x\,dx = x e^x - \int e^x\,dx = x e^x - e^x + C = \boxed{(x-1)e^x + C}.$$

Indeed, $\dfrac{d}{dx}\left((x-1)e^x\right) = e^x + (x-1)e^x = x e^x$, which is the integrand.

---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q23
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: notes
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 23
question_label: Kelas F, Soal 3
points: null
language: id
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q23.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 17)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q20
---

## Problem

$$\int \cos^3(x)\sin^7 x\,dx$$

## Hint

The power of cosine is odd: substitute $u = \sin x$ and write $\cos^3 x = \cos x\,(1-\sin^2 x)$.

## Solution

Let $u = \sin x$, $du = \cos x\,dx$, and write $\cos^3 x = \cos x\left(1-\sin^2 x\right) = \cos x(1-u^2)$:

$$\int \cos^3(x)\sin^7 x\,dx = \int (1-u^2)u^7\,du = \int\left(u^7 - u^9\right)du = \frac{u^8}{8} - \frac{u^{10}}{10} + C.$$

$$= \boxed{\frac{\sin^8 x}{8} - \frac{\sin^{10} x}{10} + C}.$$

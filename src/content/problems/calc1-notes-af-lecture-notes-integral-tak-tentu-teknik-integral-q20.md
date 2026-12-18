---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q20
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: notes
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 20
question_label: Kelas A, Soal 3
points: null
language: id
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q20.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 16)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q23
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q23
---

## Problem

$$\int \cos^5(2x)\sin^3(2x)\,dx$$

## Hint

The power of sine is odd: substitute $u = \cos(2x)$ and keep one factor $\sin(2x)\,dx$ for $du$.

## Solution

Since the power of sine is odd, let $u = \cos(2x)$, $du = -2\sin(2x)\,dx$. Write $\sin^3(2x) = \sin(2x)\left(1-\cos^2(2x)\right) = \sin(2x)(1-u^2)$:

$$\int \cos^5(2x)\sin^3(2x)\,dx = \int u^5(1-u^2)\left(-\frac{du}{2}\right) = -\frac{1}{2}\int\left(u^5 - u^7\right)du.$$

$$= -\frac{1}{2}\left(\frac{u^6}{6} - \frac{u^8}{8}\right) + C = \boxed{-\frac{\cos^6(2x)}{12} + \frac{\cos^8(2x)}{16} + C}.$$

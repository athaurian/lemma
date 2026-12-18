---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q02
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: notes
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 2
question_label: Contoh (p. 4)
points: null
language: id
topics:
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q02.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 4)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q21
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q21
---

## Problem

$$\int \sin(5x)\,dx = ?$$

## Hint

Substitute $u = 5x$, so that $du = 5\,dx$.

## Solution

Let $u = 5x$. Then $du = 5\,dx$, that is $dx = \dfrac{du}{5}$:

$$\int \sin(5x)\,dx = \frac{1}{5}\int \sin u\,du = -\frac{1}{5}\cos u + C = \boxed{-\frac{1}{5}\cos(5x) + C}.$$

Indeed, $\dfrac{d}{dx}\left(-\dfrac{1}{5}\cos(5x)\right) = -\dfrac{1}{5}\cdot(-5\sin(5x)) = \sin(5x)$, which is the integrand.

---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q27
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: notes
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 27
question_label: Soal 3 (p. 20)
points: null
language: id
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q27.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 20)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q25
---

## Problem

$$\int \cot^{-2} x\csc^6 x\,dx$$

## Hint

The power of cosecant is even: substitute $u = \cot x$ and use $\csc^2 x = 1 + \cot^2 x$.

## Solution

Let $u = \cot x$, $du = -\csc^2 x\,dx$. Since $\csc^2 x = 1+u^2$, we have $\csc^6 x\,dx = (\csc^2 x)^2\cdot\csc^2 x\,dx = (1+u^2)^2(-du)$:

$$\int \cot^{-2} x\csc^6 x\,dx = -\int u^{-2}(1+u^2)^2\,du = -\int\left(u^{-2} + 2 + u^2\right)du.$$

$$= -\left(-u^{-1} + 2u + \frac{u^3}{3}\right) + C = \frac{1}{u} - 2u - \frac{u^3}{3} + C.$$

Back-substituting $u = \cot x$ (so $\dfrac{1}{u} = \tan x$):

$$= \boxed{\tan x - 2\cot x - \frac{1}{3}\cot^3 x + C}.$$

---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q11
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: other
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 11
question_label: Latihan 3 (p. 10)
points: null
language: id
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q11.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 10)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q08
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q07
---

## Problem

$$\int x^3\sqrt{5x^2+1}\,dx$$

## Hint

Substitute $u = 5x^2+1$. Then $x^2 = \dfrac{u-1}{5}$ and $x\,dx = \dfrac{du}{10}$.

## Solution

Let $u = 5x^2+1$. Then $du = 10x\,dx$, $x\,dx = \dfrac{du}{10}$ and $x^2 = \dfrac{u-1}{5}$, so $x^3\,dx = x^2\cdot x\,dx = \dfrac{u-1}{5}\cdot\dfrac{du}{10}$:

$$\int x^3\sqrt{5x^2+1}\,dx = \frac{1}{50}\int (u-1)u^{1/2}\,du = \frac{1}{50}\int\left(u^{3/2} - u^{1/2}\right)du.$$

$$= \frac{1}{50}\left(\frac{2}{5}u^{5/2} - \frac{2}{3}u^{3/2}\right) + C = \boxed{\frac{1}{125}(5x^2+1)^{5/2} - \frac{1}{75}(5x^2+1)^{3/2} + C}.$$

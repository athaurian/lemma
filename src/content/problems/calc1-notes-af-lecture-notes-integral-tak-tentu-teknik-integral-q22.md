---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q22
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: other
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 22
question_label: Kelas F, Soal 2
points: null
language: id
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q22.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 17)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-slides-06-q14
also_appeared_in:
- calc1-slides-06-q14
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q24
---

## Problem

$$\int \sin^7(2x)\cos^{-1/4}(2x)\,dx$$

## Hint

The power of sine is odd: substitute $u = \cos(2x)$, write $\sin^7 = \sin\cdot(1-u^2)^3$ and keep $\sin(2x)\,dx$ for $du$.

## Solution

Let $u = \cos(2x)$, $du = -2\sin(2x)\,dx$, and write

$$\sin^7(2x) = \sin(2x)\left(\sin^2(2x)\right)^3 = \sin(2x)(1-u^2)^3.$$

Then

$$\int \sin^7(2x)\cos^{-1/4}(2x)\,dx = -\frac{1}{2}\int (1-u^2)^3u^{-1/4}\,du = -\frac{1}{2}\int\left(1 - 3u^2 + 3u^4 - u^6\right)u^{-1/4}\,du.$$

$$= -\frac{1}{2}\left(\frac{u^{3/4}}{3/4} - 3\frac{u^{11/4}}{11/4} + 3\frac{u^{19/4}}{19/4} - \frac{u^{27/4}}{27/4}\right) + C.$$

$$= \boxed{-\frac{2}{3}u^{3/4} + \frac{6}{11}u^{11/4} - \frac{6}{19}u^{19/4} + \frac{2}{27}u^{27/4} + C}, \qquad u = \cos(2x).$$

---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q21
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: other
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 21
question_label: Kelas F, Soal 1
points: null
language: id
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q21.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 17)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q02
---

## Problem

$$\int \sin^4(5x)\,dx$$

## Hint

Apply the half-angle identity twice, using $\sin^2\theta = \dfrac{1-\cos(2\theta)}{2}$.

## Solution

With $\theta = 5x$,

$$\sin^4\theta = \left(\frac{1-\cos 2\theta}{2}\right)^2 = \frac{1 - 2\cos 2\theta + \cos^2 2\theta}{4} = \frac{1 - 2\cos 2\theta}{4} + \frac{1+\cos 4\theta}{8},$$

so $\sin^4\theta = \dfrac{3}{8} - \dfrac{1}{2}\cos 2\theta + \dfrac{1}{8}\cos 4\theta$.

Since $dx = \dfrac{d\theta}{5}$,

$$\int \sin^4(5x)\,dx = \frac{1}{5}\int \sin^4\theta\,d\theta = \frac{1}{5}\left(\frac{3}{8}\theta - \frac{1}{4}\sin 2\theta + \frac{1}{32}\sin 4\theta\right) + C.$$

Back-substituting $\theta = 5x$:

$$= \boxed{\frac{3x}{8} - \frac{\sin(10x)}{20} + \frac{\sin(20x)}{160} + C}.$$

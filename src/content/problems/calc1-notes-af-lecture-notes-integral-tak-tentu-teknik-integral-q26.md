---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q26
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: other
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 26
question_label: Soal 2 (p. 20)
points: null
language: id
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q26.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 20)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q39
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q39
- calc1-notes-varberg-calculus-c0414-q37
---

## Problem

$$\int \tan^5(5x)\sec^{-1/5}(5x)\,dx$$

## Hint

The power of tangent is odd: substitute $u = \sec(5x)$ and use $\tan^2 = \sec^2 - 1$.

## Solution

Let $u = \sec(5x)$. Then $du = 5\sec(5x)\tan(5x)\,dx$, so $\tan(5x)\,dx = \dfrac{du}{5u}$, and

$$\tan^5(5x)\sec^{-1/5}(5x)\,dx = \tan^4(5x)\sec^{-1/5}(5x)\tan(5x)\,dx = (u^2-1)^2u^{-6/5}\frac{du}{5}.$$

Hence

$$\int \tan^5(5x)\sec^{-1/5}(5x)\,dx = \frac{1}{5}\int\left(u^{14/5} - 2u^{4/5} + u^{-6/5}\right)du.$$

$$= \frac{1}{5}\left(\frac{5}{19}u^{19/5} - 2\cdot\frac{5}{9}u^{9/5} - 5u^{-1/5}\right) + C = \boxed{\frac{u^{19/5}}{19} - \frac{2u^{9/5}}{9} - u^{-1/5} + C},$$

with $u = \sec(5x)$.

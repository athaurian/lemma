---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q08
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: other
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 8
question_label: Contoh 2 (p. 9)
points: null
language: id
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q08.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 9)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q11
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q11
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q07
---

## Problem

$$\int x^5\sqrt{1+x^2}\,dx$$

## Hint

Substitute $u = 1+x^2$ and write the remaining even powers of $x$ through $x^2 = u-1$, while the odd factor $x\,dx$ is $\dfrac{du}{2}$.

## Solution

Let $u = 1+x^2$. Then $du = 2x\,dx$, so $x\,dx = \dfrac{du}{2}$, and $x^5\,dx = x^4\cdot x\,dx = (u-1)^2\dfrac{du}{2}$:

$$\int x^5\sqrt{1+x^2}\,dx = \frac{1}{2}\int (u-1)^2u^{1/2}\,du = \frac{1}{2}\int\left(u^{5/2} - 2u^{3/2} + u^{1/2}\right)du.$$

$$= \frac{1}{2}\left(\frac{2}{7}u^{7/2} - 2\cdot\frac{2}{5}u^{5/2} + \frac{2}{3}u^{3/2}\right) + C = \frac{1}{7}u^{7/2} - \frac{2}{5}u^{5/2} + \frac{1}{3}u^{3/2} + C.$$

With $u = 1+x^2$:

$$= \boxed{\frac{1}{7}(1+x^2)^{7/2} - \frac{2}{5}(1+x^2)^{5/2} + \frac{1}{3}(1+x^2)^{3/2} + C}.$$

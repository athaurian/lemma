---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q07
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: other
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 7
question_label: Contoh 1 (p. 9)
points: null
language: id
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q07.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 9)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q11
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q11
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q08
---

## Problem

$$\int x\sqrt{x+13}\,dx$$

## Hint

Substitute $u = x+13$, so $x = u-13$ and $dx = du$.

## Solution

Let $u = x+13$. Then $x = u-13$ and $dx = du$:

$$\int x\sqrt{x+13}\,dx = \int (u-13)u^{1/2}\,du = \int\left(u^{3/2} - 13u^{1/2}\right)du.$$

Integrating term by term:

$$= \frac{2}{5}u^{5/2} - 13\cdot\frac{2}{3}u^{3/2} + C = \boxed{\frac{2}{5}(x+13)^{5/2} - \frac{26}{3}(x+13)^{3/2} + C}.$$

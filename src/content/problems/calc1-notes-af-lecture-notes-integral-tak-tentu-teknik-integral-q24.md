---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q24
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: notes
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 24
question_label: Contoh (p. 18)
points: null
language: id
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q24.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 18)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-slides-06-q14
also_appeared_in:
- calc1-slides-06-q14
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q22
---

## Problem

$$\int \sin 5x\cos 2x\,dx$$

## Hint

Use the product-to-sum identity $\sin A\cos B = \dfrac{\sin(A+B) + \sin(A-B)}{2}$.

## Solution

With $A = 5x$ and $B = 2x$,

$$\sin 5x\cos 2x = \frac{\sin 7x + \sin 3x}{2},$$

so

$$\int \sin 5x\cos 2x\,dx = \frac{1}{2}\int\left(\sin 7x + \sin 3x\right)dx = \boxed{-\frac{\cos 7x}{14} - \frac{\cos 3x}{6} + C}.$$

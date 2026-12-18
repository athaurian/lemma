---
id: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q25
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: notes
assessment_title: Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral
paper_slug: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral
question_number: 25
question_label: Soal 1 (p. 20)
points: null
language: id
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q25.py
source_files:
- calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 20)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q27
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q27
---

## Problem

$$\int \cot^3 x\csc^2 x\,dx$$

## Hint

Substitute $u = \cot x$. Then $du = -\csc^2 x\,dx$.

## Solution

Let $u = \cot x$, $du = -\csc^2 x\,dx$:

$$\int \cot^3 x\csc^2 x\,dx = -\int u^3\,du = -\frac{u^4}{4} + C = \boxed{-\frac{1}{4}\cot^4 x + C}.$$

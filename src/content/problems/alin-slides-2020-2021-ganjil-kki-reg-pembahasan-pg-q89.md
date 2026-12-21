---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q89"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 29
question_label: "29"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$S$ merentang $V$'
  - key: "b"
    text: '$S$ bergantung linier'
  - key: "c"
    text: '$\operatorname{Span}(S)$ merupakan subruang terkecil yang memuat $S$'
  - key: "d"
    text: '$S$ merupakan basis'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 29)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: c is selected and highlighted."
---

## Problem

Diketahui bahwa $S$ himpunan orthogonal di ruang hasil kali dalam $V$, dan $S$ tidak memuat vektor nol, maka...

a. $S$ merentang $V$

b. $S$ bergantung linier

c. $\operatorname{Span}(S)$ merupakan subruang terkecil yang memuat $S$

d. $S$ merupakan basis

## Hint

An orthogonal set of nonzero vectors is linearly independent, but it need not be maximal.

## Solution

An orthogonal set of nonzero vectors is linearly independent, so b is false. It need not span $V$ (a) nor be a basis (d): in $R^{2}$, $S = \{(1,0)\}$ is orthogonal and does not span $R^{2}$.

Option c is true for any set $S$: the span of $S$ is by definition the smallest subspace containing $S$.

The answer is **c**.

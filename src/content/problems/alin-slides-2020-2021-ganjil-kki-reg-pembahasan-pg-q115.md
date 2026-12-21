---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q115"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 55
question_label: "55"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto 0$'
  - key: "b"
    text: '$T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto a + b + 3c - 2d$'
  - key: "c"
    text: '$T(A) = \det(A)$'
  - key: "d"
    text: '$T : A \mapsto \operatorname{trace}(2A)$'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 38)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: b is selected and c is highlighted as the corrected answer."
---

## Problem

Diberikan fungsi $T$ yang memetakan matriks $2 \times 2$ ke himpunan bilangan nyata. Berikut ini yang **bukan** transformasi linier adalah..

a. $T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto 0$

b. $T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto a + b + 3c - 2d$

c. $T(A) = \det(A)$

d. $T : A \mapsto \operatorname{trace}(2A)$

## Hint

Look for the option where a product of the entries appears.

## Solution

- a. is the zero map, linear.
- b. is a linear combination of the entries, hence linear.
- d. is linear: $\operatorname{trace}(2(A + B)) = \operatorname{trace}(2A) + \operatorname{trace}(2B)$ and it respects scalar multiples.
- c. is not linear: $\det(A + B) \neq \det(A) + \det(B)$ in general. For example with $A = B = I_{2}$, $\det(A + B) = \det(2I) = 4$ while $\det(A) + \det(B) = 2$.

The answer is **c**.

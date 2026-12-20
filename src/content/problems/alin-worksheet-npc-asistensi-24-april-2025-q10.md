---
id: "alin-worksheet-npc-asistensi-24-april-2025-q10"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Soal RHKD Aljabar Linear (24 April 2025)"
paper_slug: "alin-worksheet-npc-asistensi-24-april-2025"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-24-april-2025-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi 24 April 2025.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source slide prints an (S) marker after the statement; it is an answer annotation, not part of the statement."
  - "The statement is repeated on p. 14 with the counterexample v1 = (1, 0), v2 = (1, 1)."
---

## Problem

Setiap himpunan bebas linier dalam ruang hasil kali dalam pasti orthogonal

## Hint

Recall the true direction of the implication: an orthogonal set of nonzero vectors is linearly independent. Try to find two independent vectors that are not orthogonal.

## Solution

**Salah.**

Orthogonality implies linear independence (for nonzero vectors), but not conversely. In $R^2$ take

$$v_1 = (1, 0), \qquad v_2 = (1, 1).$$

They are linearly independent, since the matrix with these columns has determinant $1 \neq 0$, but

$$\langle v_1, v_2 \rangle = 1 \cdot 1 + 0 \cdot 1 = 1 \neq 0,$$

so the set $\{v_1, v_2\}$ is not orthogonal. The correct implication is: every orthogonal set of nonzero vectors is linearly independent.

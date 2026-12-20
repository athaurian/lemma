---
id: "alin-quiz-npc-pr-2-26092017-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 2 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-2-26092017"
question_number: 2
question_label: "A.2"
points: 3
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 2_26092017.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The paper prints neither an academic year nor a term; only the deadline (Rabu, 4 Oktober 2017) appears, so both fields are Unknown."
---

## Problem

A. Jawablah dengan Benar/Salah untuk pernyataan-pernyataan berikut ini disertai dengan penjelasan Anda.

2. [3] Nilai dari kofaktor $C_{ij}$ pasti berbeda dengan minor $M_{ij}$ bila $i + j$ genap.

Penjelasan :

## Hint

Use the definition $C_{ij} = (-1)^{i+j}M_{ij}$ and check what the sign factor becomes when $i+j$ is even.

## Solution

**Salah** (false). By definition $C_{ij} = (-1)^{i+j}M_{ij}$. When $i+j$ is even, $(-1)^{i+j} = 1$, which means $C_{ij} = M_{ij}$: the cofactor and the minor are equal, not different. For example, in

$$A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$

the minor is $M_{11} = 4$ and the cofactor is $C_{11} = (-1)^{2}(4) = 4$. The two values differ only when $i+j$ is odd (and $M_{ij} \neq 0$).
---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q118"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 58
question_label: "58"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 39)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected and highlighted."
---

## Problem

Diketahui bahwa $S$ himpunan orthogonal di ruang hasil kali dalam $V$, dan $S$ tidak memuat vektor nol, maka $S$ bebas linear.

## Hint

Suppose a finite combination of vectors of $S$ is zero and take its inner product with one of them.

## Solution

Let $\mathbf{v}_{1}, \dots, \mathbf{v}_{k} \in S$ and $c_{1}\mathbf{v}_{1} + \dots + c_{k}\mathbf{v}_{k} = \mathbf{0}$. Taking the inner product with $\mathbf{v}_{i}$ kills all terms except $c_{i}\langle \mathbf{v}_{i}, \mathbf{v}_{i} \rangle$, since the set is orthogonal. As $\mathbf{v}_{i} \neq \mathbf{0}$, $\langle \mathbf{v}_{i}, \mathbf{v}_{i} \rangle \neq 0$, so $c_{i} = 0$ for every $i$. Hence $S$ is linearly independent. The statement is **True**.

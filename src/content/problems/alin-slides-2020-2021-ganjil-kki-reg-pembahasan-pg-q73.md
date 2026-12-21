---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q73"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 13
question_label: "13"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected."
---

## Problem

Jika $\mathbf{u}$ tegak lurus dengan semua vektor di $\operatorname{Row}(A)$ maka $A\mathbf{u} = 0$.

## Hint

Each component of $A\mathbf{u}$ is the dot product of $\mathbf{u}$ with a row of $A$.

## Solution

Write $A$ with rows $\mathbf{r}_{1}, \dots, \mathbf{r}_{m}$. Then $A\mathbf{u} = (\mathbf{r}_{1} \cdot \mathbf{u}, \dots, \mathbf{r}_{m} \cdot \mathbf{u})$. Since every row lies in $\operatorname{Row}(A)$ and $\mathbf{u}$ is perpendicular to all vectors there, each $\mathbf{r}_{i} \cdot \mathbf{u} = 0$, so $A\mathbf{u} = 0$. Equivalently $\mathbf{u} \in \operatorname{Row}(A)^{\perp} = \operatorname{Null}(A)$. The statement is **True**.

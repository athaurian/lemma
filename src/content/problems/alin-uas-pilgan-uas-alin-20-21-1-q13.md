---
id: "alin-uas-pilgan-uas-alin-20-21-1-q13"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 13
question_label: "13"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "True"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $\mathbf{u}$ tegak lurus dengan semua vektor di $\operatorname{Row}(A)$ maka $A\mathbf{u} = \mathbf{0}$.

## Hint

A vector orthogonal to the row space solves the homogeneous system.

## Solution

The rows of $A$ span $\operatorname{Row}(A)$. If $\mathbf{u}$ is orthogonal to every vector of $\operatorname{Row}(A)$, then in particular $\mathbf{u}$ is orthogonal to each row $\mathbf{r}_i$ of $A$, so

$$\mathbf{r}_i \cdot \mathbf{u} = 0 \quad \text{for every row } i.$$

The $i$-th entry of $A\mathbf{u}$ is exactly $\mathbf{r}_i \cdot \mathbf{u}$, hence $A\mathbf{u} = \mathbf{0}$. Equivalently, $\operatorname{Row}(A)^\perp = \operatorname{Null}(A)$. The statement is **True**.

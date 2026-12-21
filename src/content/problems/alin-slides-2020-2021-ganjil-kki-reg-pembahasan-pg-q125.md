---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q125"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 65
question_label: "65"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 41)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected and highlighted."
---

## Problem

Diketahui bahwa $T : R^{n} \longrightarrow R^{m}$, maka $\operatorname{Range}(T)$ adalah subruang dari $R^{m}$.

## Hint

The range consists of the images $T(\mathbf{x})$, which are vectors of the codomain.

## Solution

$\operatorname{Range}(T) = \{T(\mathbf{x}) : \mathbf{x} \in R^{n}\}$ is a subset of $R^{m}$, and it is closed under addition and scalar multiplication because $T$ is linear: $T\mathbf{x} + T\mathbf{y} = T(\mathbf{x} + \mathbf{y})$ and $cT\mathbf{x} = T(c\mathbf{x})$. It also contains $\mathbf{0} = T(\mathbf{0})$. Hence it is a subspace of $R^{m}$. The statement is **True**.

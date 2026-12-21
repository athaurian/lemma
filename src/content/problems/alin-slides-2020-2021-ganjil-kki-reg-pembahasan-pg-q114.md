---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q114"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 54
question_label: "54"
points: 1
language: "id"
topics:
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected and highlighted."
---

## Problem

$A$ berordo $5 \times 5$ dan $\operatorname{rank}(A) = 4$, maka terdapat vektor di $R^{5}$ yang tidak berada di $\operatorname{Coll}(A)$.

## Hint

The column space of a rank 4 matrix in $R^{5}$ has dimension 4, strictly less than 5.

## Solution

For a $5 \times 5$ matrix with $\operatorname{rank}(A) = 4$, the column space $\operatorname{Coll}(A)$ has dimension 4, hence it is a proper subspace of $R^{5}$ and cannot contain every vector of $R^{5}$. Concretely, $\dim \operatorname{Null}(A) = 5 - 4 = 1$, so any nonzero vector $\mathbf{v}$ with $A\mathbf{v} = 0$ satisfies $\langle \mathbf{v}, A\mathbf{x} \rangle = \langle A^{T}\mathbf{v}, \mathbf{x} \rangle = 0$ for all $\mathbf{x}$, that is, it is orthogonal to the whole column space and is not in it. The statement is **True**.

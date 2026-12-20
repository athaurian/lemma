---
id: "alin-quiz-npc-pr-4-14112017-q02"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 2
question_label: "A.2"
points: 3
language: "id"
topics:
  - "matrix-algebra"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. [3 poin] Jika $A$ adalah matriks persegi dan $E$ adalah matriks elementer dengan ordo yang sama, maka $\operatorname{Row}(EA) = \operatorname{Row}(A)$.

## Hint

An elementary matrix is invertible. Compare the row spaces of $A$ and $EA$ through the rows of $EA$ as linear combinations of the rows of $A$, then reverse the roles of $A$ and $EA$.

## Solution

**Benar** (true). An elementary matrix $E$ comes from the identity by one elementary row operation, so $E$ is invertible (each row operation has an inverse row operation of the same type).

Every row of $EA$ is a linear combination of the rows of $A$: the $i$-th row is $(EA)_i = \sum_j E_{ij} A_j$, where $A_j$ is the $j$-th row of $A$. Hence

$$\operatorname{Row}(EA) \subseteq \operatorname{Row}(A).$$

Conversely $A = E^{-1}(EA)$ and $E^{-1}$ is also invertible, so the same argument gives $\operatorname{Row}(A) \subseteq \operatorname{Row}(EA)$. Therefore $\operatorname{Row}(EA) = \operatorname{Row}(A)$.

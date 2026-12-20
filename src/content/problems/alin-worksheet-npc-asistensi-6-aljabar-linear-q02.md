---
id: "alin-worksheet-npc-asistensi-6-aljabar-linear-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 6 Aljabar Linear (30 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-6-aljabar-linear"
question_number: 2
question_label: "Slide 5"
points: null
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 6 Aljabar Linear.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Banyaknya peubah bebas dalam persamaan $Ax=0$ sama dengan dimensi ruang $\operatorname{Null}(A)$

True/False

## Hint

Free variables parameterize the solutions of $Ax=0$. Count them with the rank-nullity theorem and compare with $\dim \operatorname{Null}(A)$.

## Solution

True. The null space $\operatorname{Null}(A)$ is exactly the solution set of the homogeneous system $Ax=0$. If $A$ has $n$ columns and rank $r$, row reduction leaves $r$ pivot variables and $n-r$ free variables, and the rank-nullity theorem gives

$$\dim \operatorname{Null}(A) = n - r.$$

Hence the number of free variables equals the dimension of the null space.
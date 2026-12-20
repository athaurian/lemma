---
id: "alin-worksheet-npc-asistensi-7-aljabar-linear-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 7 Aljabar Linear"
paper_slug: "alin-asistensi-7-2025"
question_number: 5
question_label: "Slide 10"
points: null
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
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 7 Aljabar Linear.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "True/False slide. The deck's answer slide (p. 11) states False with the counterexample v1=(1,0), v2=(1,1)."
  - "rhkd is the course abbreviation for ruang hasil kali dalam (inner product space)."
---

## Problem

Setiap himpunan yang bebas linear dalam rhkd pasti ortogonal

## Hint

Linear independence forbids one vector from being a combination of the others. Does it also force the vectors to be perpendicular?

## Solution

False. Consider $v_1 = (1,0)$ and $v_2 = (1,1)$ in $R^2$ with the standard inner product. If $c_1v_1 + c_2v_2 = 0$, then $(c_1 + c_2, c_2) = (0,0)$, so $c_2 = 0$ and then $c_1 = 0$. The set is linearly independent. But

$$\langle v_1,v_2 \rangle = 1 \cdot 1 + 0 \cdot 1 = 1 \neq 0,$$

so the two vectors are not orthogonal.

Linear independence only guarantees that no vector of the set is a linear combination of the others. The valid implication is the converse: an orthogonal set of nonzero vectors is always linearly independent.
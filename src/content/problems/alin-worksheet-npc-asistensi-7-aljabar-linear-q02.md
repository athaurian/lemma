---
id: "alin-worksheet-npc-asistensi-7-aljabar-linear-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 7 Aljabar Linear"
paper_slug: "alin-asistensi-7-2025"
question_number: 2
question_label: "Slide 4"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-7-aljabar-linear-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 7 Aljabar Linear.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The candidate formula is handwritten on the slide and was read from a 300 dpi render."
  - "True/False slide. The deck's answer slide (p. 5) states False karena ada yang pasangannya tidak sesuai."
---

## Problem

Berikut ini adalah fungsi hasil kali dalam di $R^4$

$$\langle a,b \rangle = 2a_1b_2 + 3a_2b_1 + a_3b_3 + a_4b_4$$

untuk setiap $a = (a_1, a_2, a_3, a_4)$ dan $b = (b_1, b_2, b_3, b_4)$

## Hint

Test the axioms one at a time, starting with symmetry. One pair of vectors with $\langle a,b \rangle \neq \langle b,a \rangle$ is enough to refute the claim.

## Solution

False. The formula is not symmetric. Take $a = (1,0,0,0)$ and $b = (0,1,0,0)$. Then

$$\langle a,b \rangle = 2 \cdot 1 \cdot 1 = 2, \qquad \langle b,a \rangle = 3 \cdot 1 \cdot 1 = 3,$$

so $\langle a,b \rangle \neq \langle b,a \rangle$ and the symmetry axiom fails.

Positive definiteness fails as well. For $v = (1,-1,0,0)$,

$$\langle v,v \rangle = 2 \cdot 1 \cdot (-1) + 3 \cdot (-1) \cdot 1 = -5 < 0.$$

Hence the function is not an inner product on $R^4$.
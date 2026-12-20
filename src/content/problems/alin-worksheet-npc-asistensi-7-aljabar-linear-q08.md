---
id: "alin-worksheet-npc-asistensi-7-aljabar-linear-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 7 Aljabar Linear"
paper_slug: "alin-asistensi-7-2025"
question_number: 8
question_label: "Slide 16"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-7-aljabar-linear-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 7 Aljabar Linear.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "True/False slide. The deck's answer slide (p. 17) states True and checks linear independence, spanning, orthogonality and unit norms."
---

## Problem

Himpunan $B = \{(1, 0, 0),(0,-1,0),(0,0,-1)\}$ merupakan basis ortonormal di $R^3$

## Hint

An orthonormal basis consists of pairwise orthogonal unit vectors. Count the vectors and compare with the dimension of $R^3$.

## Solution

True. Write $v_1 = (1,0,0)$, $v_2 = (0,-1,0)$ and $v_3 = (0,0,-1)$. Every pair is orthogonal:

$$\langle v_1,v_2 \rangle = 0, \qquad \langle v_1,v_3 \rangle = 0, \qquad \langle v_2,v_3 \rangle = 0,$$

because the two vectors in each pair have their nonzero entries in different positions. Each vector is a unit vector, since $\|v_1\| = \|v_2\| = \|v_3\| = 1$.

Three pairwise orthogonal nonzero vectors are linearly independent, and $R^3$ has dimension $3$, so $B$ spans $R^3$ as well. Hence $B$ is an orthonormal basis of $R^3$.
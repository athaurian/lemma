---
id: "alin-worksheet-npc-asistensi-7-aljabar-linear-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 7 Aljabar Linear"
paper_slug: "alin-asistensi-7-2025"
question_number: 3
question_label: "Slide 6"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 7 Aljabar Linear.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "True/False slide. The deck's answer slide (p. 7) states True, yaitu bobotnya 1."
---

## Problem

Hasil kali titik di $R^3$ adalah hasil kali dalam berbobot

## Hint

Compare the dot product with the general weighted formula and identify the weights.

## Solution

True. The standard dot product is

$$\langle u,v \rangle = u_1v_1 + u_2v_2 + u_3v_3 = 1 \cdot u_1v_1 + 1 \cdot u_2v_2 + 1 \cdot u_3v_3,$$

which is the weighted inner product with weights $w_1 = w_2 = w_3 = 1$. A weighted inner product $\sum w_i u_i v_i$ satisfies the inner product axioms exactly when every weight is positive, and here all weights equal $1 > 0$. So the dot product is a weighted inner product, the special case where all weights are equal to 1.
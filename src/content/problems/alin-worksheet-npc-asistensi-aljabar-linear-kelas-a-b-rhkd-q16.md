---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q16"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 16
question_label: "NO 16"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Salah"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 31-32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source writes P² for the space of polynomials of degree at most 2."
---

## Problem

Benar/Salah: Vektor $2x+x^2$ dan $1+x+2x^2$ ortogonal di RHKD $P^2$ dengan hasil kali dalam $\langle p,q\rangle = p_0q_0 + 2p_1q_1 + 3p_2q_2$

## Hint

Read off the coefficients of each polynomial and evaluate the given inner product.

## Solution

Write $p(x) = 2x + x^2$, which gives $(p_0,p_1,p_2) = (0,2,1)$, and $q(x) = 1 + x + 2x^2$, which gives $(q_0,q_1,q_2) = (1,1,2)$. Then
$$\langle p,q\rangle = p_0q_0 + 2p_1q_1 + 3p_2q_2 = (0)(1) + 2(2)(1) + 3(1)(2) = 0 + 4 + 6 = 10 \ne 0.$$
The inner product is nonzero, which means the vectors are not orthogonal, so the statement is **Salah**.

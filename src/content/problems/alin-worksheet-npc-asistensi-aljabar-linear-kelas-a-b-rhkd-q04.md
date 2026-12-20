---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 4
question_label: "NO 04"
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
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 9-10)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui bahwa terdapat vektor $a$ dan $b$ di ruang hasil kali dalam $V$. Maka, Berdasarkan aksioma positif, $\langle a,b\rangle \ge 0$

## Hint

Read the positivity axiom again. Which argument of the inner product is repeated?

## Solution

**Salah.**

The positivity axiom applies to $\langle v,v\rangle$, not to $\langle a,b\rangle$ with two different vectors:
$$\langle v,v\rangle \ge 0 \quad \text{dan} \quad \langle v,v\rangle = 0 \iff v = 0.$$
The inner product of two arbitrary vectors can be negative. In $\mathbb{R}^2$ with the dot product, take $a = (1,0)$ and $b = (-1,0)$:
$$\langle a,b\rangle = 1\cdot(-1) + 0\cdot 0 = -1 < 0.$$
What the axiom guarantees is $\langle a,a\rangle = \|a\|^{2} \ge 0$.

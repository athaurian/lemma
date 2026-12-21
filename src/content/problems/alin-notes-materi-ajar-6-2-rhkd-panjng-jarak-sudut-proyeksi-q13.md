---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 13
question_label: "Pre-test"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The pre-test has no printed answer key. The solution is self-derived."
  - "Academic year and term are not printed on the slides."
---

## Problem

Jawablah pertanyaan-pertanyaan berikut ini:

1. Apa beda definisi ruang vektor dan ruang hasil kali dalam?
2. Berikan 10 contoh fungsi hasil kali dalam di $R^2$
3. Berapa panjang vektor $(1, 2)$?
4. Berapakah jarak vektor $(1, 0)$ ke $(1, 1)$?

## Hint

An inner product space is a vector space with one extra function. For the examples in $R^2$, every symmetric positive definite $2\times 2$ matrix $\begin{bmatrix} a & b \\ b & c \end{bmatrix}$ defines one by $\langle\mathbf{u},\mathbf{v}\rangle = a u_1v_1 + b(u_1v_2+u_2v_1) + c u_2v_2$.

## Solution

1. Ruang vektor adalah himpunan dengan operasi penjumlahan dan perkalian skalar yang memenuhi aksioma ruang vektor. Ruang hasil kali dalam adalah ruang vektor yang dilengkapi satu fungsi lagi, yaitu hasil kali dalam $\langle\cdot,\cdot\rangle$ yang simetris, linear pada argumen pertama, dan definit positif. Setiap ruang hasil kali dalam adalah ruang vektor, tetapi tidak sebaliknya.

2. Untuk setiap matriks simetris definit positif $\begin{bmatrix} a & b \\ b & c \end{bmatrix}$, yaitu $a > 0$ dan $ac - b^2 > 0$, fungsi
   $$\langle\mathbf{u},\mathbf{v}\rangle = a u_1v_1 + b(u_1v_2+u_2v_1) + c u_2v_2$$
   adalah hasil kali dalam di $R^2$. Sepuluh contoh:
   1. $u_1v_1 + u_2v_2$
   2. $2u_1v_1 + u_2v_2$
   3. $u_1v_1 + 3u_2v_2$
   4. $2u_1v_1 + 2u_2v_2$
   5. $4u_1v_1 + u_2v_2$
   6. $u_1v_1 + 4u_2v_2$
   7. $5u_1v_1 + 5u_2v_2$
   8. $2u_1v_1 + u_1v_2 + u_2v_1 + 2u_2v_2$
   9. $3u_1v_1 + u_1v_2 + u_2v_1 + 3u_2v_2$
   10. $2u_1v_1 - u_1v_2 - u_2v_1 + 2u_2v_2$

   Masing-masing memenuhi $a > 0$ dan $ac - b^2 > 0$, sehingga simetris dan definit positif.

3. $\|(1,2)\| = \sqrt{1^2 + 2^2} = \sqrt{5}$.

4. $d((1,0),(1,1)) = \|(1,0)-(1,1)\| = \|(0,-1)\| = 1$.

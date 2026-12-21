---
id: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Silang, Persamaan Garis dan Bidang (Materi Ajar 4_3, Januari 2023)"
paper_slug: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1"
question_number: 2
question_label: "Contoh 4"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/15_Materi Ajar 4_3 hasilKaliSilang, persm grs bid Januari 2023 (1).pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example (Contoh 4) from the Hasil Kali Silang slides. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan $\mathbf{a} = 3\mathbf{i} - 2\mathbf{j} + 5\mathbf{k}$, $\mathbf{b} = \mathbf{i} + 4\mathbf{j} - 4\mathbf{k}$, dan $\mathbf{c} = 3\mathbf{j} + 2\mathbf{k}$, maka hitunglah $\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})$, $\mathbf{c}\cdot(\mathbf{a}\times\mathbf{b})$, dan $\mathbf{b}\cdot(\mathbf{c}\times\mathbf{a})$.

## Hint

Each scalar triple product is the determinant of the $3\times 3$ matrix whose rows are the three vectors in the stated order.

## Solution

Write the components of the three vectors as rows and expand each determinant:
$$\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) = \begin{vmatrix} 3 & -2 & 5 \\ 1 & 4 & -4 \\ 0 & 3 & 2 \end{vmatrix} = 3(8+12) - (-2)(2) + 5(3) = 60 + 4 + 15 = 79.$$

$$\mathbf{c}\cdot(\mathbf{a}\times\mathbf{b}) = \begin{vmatrix} 0 & 3 & 2 \\ 3 & -2 & 5 \\ 1 & 4 & -4 \end{vmatrix} = 0 - 3(-12-5) + 2(12+2) = 51 + 28 = 79.$$

$$\mathbf{b}\cdot(\mathbf{c}\times\mathbf{a}) = \begin{vmatrix} 1 & 4 & -4 \\ 0 & 3 & 2 \\ 3 & -2 & 5 \end{vmatrix} = 1(15+4) - 4(0-6) + (-4)(0-9) = 19 + 24 + 36 = 79.$$

All three values agree. This is expected, because each determinant is obtained from the previous one by a cyclic permutation of the rows, and a cyclic permutation does not change the determinant.

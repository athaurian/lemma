---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q14"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 14
question_label: "Slide 19"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 19)"
rubric_files: []
has_diagram: false
---

## Problem

Dua matriks koeﬁsien ekuivalen baris, maka sistem-sistem persamaan linearnya ekuivalen atau mempunyai solusi yang sama

## Hint

Row equivalence of the coefficient matrices ignores the right-hand side. Build two systems with the same coefficient matrix but different constants.

## Solution

Salah (False). Row equivalence of coefficient matrices does not keep the right-hand side consistent, so the systems need not have the same solutions.

Counterexample. Take

$$\text{SPL 1: } x + y = 2, \quad 2x + y = 3 \qquad \text{SPL 2: } 2x + 2y = 3, \quad 2x + y = 5.$$

The coefficient matrices are

$$\begin{bmatrix} 1 & 1 \\ 2 & 1 \end{bmatrix} \quad \text{and} \quad \begin{bmatrix} 2 & 2 \\ 2 & 1 \end{bmatrix},$$

and the second is obtained from the first by $R_1 \leftarrow 2R_1$, so they are row equivalent. Yet SPL 1 has the solution $x = 1$, $y = 1$, while SPL 2 gives $x = \frac{7}{2}$, $y = -2$.

The correct statement uses the **augmented** matrix: if two augmented matrices are row equivalent, then the systems they represent are equivalent.

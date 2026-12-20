---
id: "alin-npc-lk-05-q15"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 15
question_label: "B6"
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "SALAH"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Komposisi dua transformasi linear bersifat komutatif.

**Benar/Salah**

Alasan/penjelasan:

## Hint

Matrix multiplication is not commutative. Try a projection and a swap of coordinates.

## Solution

**SALAH.**

Composition of linear maps corresponds to matrix multiplication, which is not commutative in general. Take
$$S(x,y) = (x,0) \quad\text{(projection on the x-axis)}, \qquad R(x,y) = (y,x) \quad\text{(coordinate swap)}.$$
Then
$$(S \circ R)(x,y) = S(y,x) = (y,0), \qquad (R \circ S)(x,y) = R(x,0) = (0,x),$$
so $S \circ R \neq R \circ S$. In matrix form,
$$\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \neq \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}.$$
Composition is commutative only in special cases, for example for two operators whose matrices are both diagonal in the same basis.

---
id: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Silang, Persamaan Garis dan Bidang (Materi Ajar 4_3, Januari 2023)"
paper_slug: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1"
question_number: 1
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/15_Materi Ajar 4_3 hasilKaliSilang, persm grs bid Januari 2023 (1).pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example (Contoh 3) from the Hasil Kali Silang slides. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Hitung $\mathbf{v} \times \mathbf{w}$ dengan $\mathbf{v} = (1, 4, -4)$ dan $\mathbf{w} = (0, 3, 2)$.

## Hint

Expand the cross product with the determinant recipe: each component is a $2\times 2$ minor of the array whose rows are $\mathbf{v}$ and $\mathbf{w}$, and the middle component takes a minus sign.

## Solution

Form the $2\times 3$ array with rows $\mathbf{v} = (1, 4, -4)$ and $\mathbf{w} = (0, 3, 2)$. The components of $\mathbf{v} \times \mathbf{w}$ are its three $2\times 2$ minors, with the middle one negated:

$$\mathbf{v} \times \mathbf{w} = \left( \begin{vmatrix} 4 & -4 \\ 3 & 2 \end{vmatrix},\ -\begin{vmatrix} 1 & -4 \\ 0 & 2 \end{vmatrix},\ \begin{vmatrix} 1 & 4 \\ 0 & 3 \end{vmatrix} \right).$$

The minors are
$$\begin{vmatrix} 4 & -4 \\ 3 & 2 \end{vmatrix} = 4\cdot 2 - (-4)\cdot 3 = 8 + 12 = 20,$$
$$\begin{vmatrix} 1 & -4 \\ 0 & 2 \end{vmatrix} = 1\cdot 2 - (-4)\cdot 0 = 2, \qquad \begin{vmatrix} 1 & 4 \\ 0 & 3 \end{vmatrix} = 1\cdot 3 - 4\cdot 0 = 3.$$

Therefore
$$\mathbf{v} \times \mathbf{w} = (20, -2, 3) = 20\mathbf{i} - 2\mathbf{j} + 3\mathbf{k}.$$

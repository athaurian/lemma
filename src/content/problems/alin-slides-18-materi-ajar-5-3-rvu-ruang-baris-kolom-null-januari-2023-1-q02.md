---
id: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (Materi Ajar 5_3, Jan 2023)"
paper_slug: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1"
question_number: 2
question_label: "Contoh 21"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/18_Materi Ajar 5_3 RVU Ruang baris kolom null Januari 2023 (1).pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints the claims but no explicit question, so the task asks to check the printed claims and draw the printed conclusion."
  - "Worked example with the answers printed on the slides. No rubric file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 21:

Perhatikan matriks-matriks berikut, dengan $B_2$, $B_3$, dan $B_4$ diperoleh dari $B_1$ melalui operasi baris elementer.

$$B_1=\begin{bmatrix}1&10&0\\5&50&0\\0&0&3\end{bmatrix},\qquad B_2=\begin{bmatrix}1&10&0\\0&0&3\\5&50&0\end{bmatrix},\qquad B_3=\begin{bmatrix}1&10&0\\10&100&0\\0&0&3\end{bmatrix},\qquad B_4=\begin{bmatrix}1&10&0\\5&50&6\\0&0&3\end{bmatrix}$$

Pada setiap matriks, periksa bahwa $c_2=10c_1$, bahwa $\{c_1,c_3\}$ bebas linier, dan bahwa $\{c_2,c_3\}$ bebas linier. Apa yang dapat disimpulkan tentang hubungan dependensi linier kolom-kolom terhadap operasi baris elementer?

## Hint

Write the columns of one matrix and check the relation $c_2=10c_1$ entry by entry. Two vectors are independent when neither is a multiple of the other, and $c_2=10c_1$ lets you transfer any conclusion from $\{c_1,c_3\}$ to $\{c_2,c_3\}$.

## Solution

Take $B_1$. Its columns are

$$c_1=\begin{bmatrix}1\\5\\0\end{bmatrix},\qquad c_2=\begin{bmatrix}10\\50\\0\end{bmatrix},\qquad c_3=\begin{bmatrix}0\\0\\3\end{bmatrix},$$

and indeed $c_2=10c_1$. To see that $\{c_1,c_3\}$ is independent, suppose $\alpha c_1+\beta c_3=0$. The third coordinate gives $3\beta=0$, hence $\beta=0$. The first coordinate then gives $\alpha=0$. Since $c_2$ is a nonzero multiple of $c_1$, the set $\{c_2,c_3\}$ is independent as well.

The same computation works for the other three matrices, because their columns are only rearranged or rescaled:

- $B_2$: $c_1=(1,0,5)$, $c_2=(10,0,50)=10c_1$, $c_3=(0,3,0)$.
- $B_3$: $c_1=(1,10,0)$, $c_2=(10,100,0)=10c_1$, $c_3=(0,0,3)$.
- $B_4$: $c_1=(1,5,0)$, $c_2=(10,50,0)=10c_1$, $c_3=(0,6,3)$.

In every case $c_2=10c_1$ and both pairs $\{c_1,c_3\}$ and $\{c_2,c_3\}$ are independent.

Conclusion: the linear dependence relations among the columns do not change under elementary row operations. In all four matrices the only relation is $c_2-10c_1=0$, and every pair except $\{c_1,c_2\}$ is independent. Note that the column space itself may change, as Contoh 20 shows. What is preserved is which columns are dependent.

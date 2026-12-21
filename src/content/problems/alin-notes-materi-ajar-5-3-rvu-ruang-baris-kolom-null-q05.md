---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 5
question_label: "Contoh 21"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 11)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Worked example with the claims printed on the slide. The slide does not print a question, so the task asks to check the printed claims."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 21:

Diberikan matriks-matriks berikut, dengan $B_2$, $B_3$, dan $B_4$ diperoleh dari $B_1$ melalui operasi baris elementer.

$$B_1=\begin{bmatrix}1&10&0\\5&50&0\\0&0&3\end{bmatrix},\qquad B_2=\begin{bmatrix}1&10&0\\0&0&3\\5&50&0\end{bmatrix},\qquad B_3=\begin{bmatrix}1&10&0\\10&100&0\\0&0&3\end{bmatrix},\qquad B_4=\begin{bmatrix}1&10&0\\5&50&6\\0&0&3\end{bmatrix}$$

Pada setiap matriks, periksa bahwa $c_2=10c_1$, bahwa $\{c_1,c_3\}$ bebas linier, dan bahwa $\{c_2,c_3\}$ bebas linier. Apa yang dapat disimpulkan tentang hubungan dependensi linier kolom-kolom terhadap operasi baris elementer?

## Hint

Check the relation column by column, and check independence by seeing whether one column is a multiple of the other. The point is that all four matrices tell the same story about their columns.

## Solution

In each matrix the columns are $c_1$, $c_2$, $c_3$.

- $B_1$: $c_1=(1,5,0)$, $c_2=(10,50,0)=10c_1$, $c_3=(0,0,3)$.
- $B_2$: $c_1=(1,0,5)$, $c_2=(10,0,50)=10c_1$, $c_3=(0,3,0)$.
- $B_3$: $c_1=(1,10,0)$, $c_2=(10,100,0)=10c_1$, $c_3=(0,0,3)$.
- $B_4$: $c_1=(1,5,0)$, $c_2=(10,50,0)=10c_1$, $c_3=(0,6,3)$.

So $c_2=10c_1$ holds for every matrix. Since $c_1\neq 0$ and $c_3$ is not a scalar multiple of $c_1$, the sets $\{c_1,c_3\}$ and $\{c_2,c_3\}=\{10c_1,c_3\}$ are linearly independent.

Conclusion: elementary row operations preserve the linear dependency relations among the columns. If $c_j=\sum k_i c_i$ holds before a row operation, it holds after it, and independence relations are unchanged as well. This is why the pivot columns of an echelon form identify a basis of the column space of the original matrix.

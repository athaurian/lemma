---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 4
question_label: "Contoh 20"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 9-10)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Worked example with the answers printed on the slides. No rubric file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 20:

Untuk matriks-matriks berikut, tentukan $\operatorname{Coll}(A_i)$, $\operatorname{Row}(A_i)$, dan $\operatorname{Null}(A_i)$.

$$A_1=\begin{bmatrix}1&0&0\\0&1&0\\0&0&0\end{bmatrix},\qquad A_2=\begin{bmatrix}1&0&0\\0&0&0\\0&1&0\end{bmatrix},\qquad A_3=\begin{bmatrix}1&10&0\\0&1&0\\0&0&0\end{bmatrix}$$

## Hint

The column space is spanned by the columns, the row space by the rows, and the null space collects the solutions of $A_ix=0$. Compare the three matrices, remembering that $A_2$ and $A_3$ come from $A_1$ by elementary row operations.

## Solution

For $A_1$:

- $\operatorname{Coll}(A_1)=\operatorname{span}\{(1,0,0),(0,1,0)\}=\left\{\begin{bmatrix}a\\b\\0\end{bmatrix}: a,b\in\mathbb{R}\right\}$.
- $\operatorname{Row}(A_1)=\operatorname{span}\{(1,0,0),(0,1,0)\}=\{[a\ b\ 0]: a,b\in\mathbb{R}\}$.
- $\operatorname{Null}(A_1)$: $x_1=0$, $x_2=0$, so $x=(0,0,t)$ and $\operatorname{Null}(A_1)=\operatorname{span}\{(0,0,1)\}$.

For $A_2$:

- $\operatorname{Coll}(A_2)=\operatorname{span}\{(1,0,0),(0,0,0),(0,1,0)\}=\left\{\begin{bmatrix}a\\0\\b\end{bmatrix}: a,b\in\mathbb{R}\right\}$.
- $\operatorname{Row}(A_2)=\operatorname{span}\{(1,0,0),(0,1,0)\}=\{[a\ b\ 0]: a,b\in\mathbb{R}\}$.
- $\operatorname{Null}(A_2)$: $x_1=0$, $x_2=0$, so $\operatorname{Null}(A_2)=\operatorname{span}\{(0,0,1)\}$.

For $A_3$:

- $\operatorname{Coll}(A_3)=\operatorname{span}\{(1,0,0),(10,1,0)\}=\left\{\begin{bmatrix}a\\b\\0\end{bmatrix}: a,b\in\mathbb{R}\right\}$.
- $\operatorname{Row}(A_3)=\operatorname{span}\{(1,10,0),(0,1,0)\}=\{[a\ b\ 0]: a,b\in\mathbb{R}\}$.
- $\operatorname{Null}(A_3)$: $x_1+10x_2=0$, $x_2=0$, so $x_1=0$ and $\operatorname{Null}(A_3)=\operatorname{span}\{(0,0,1)\}$.

Conclusion:

- $\operatorname{Null}(A_1)=\operatorname{Null}(A_2)=\operatorname{Null}(A_3)$ because elementary row operations do not change the solutions of $A_ix=0$.
- $\operatorname{Row}(A_1)=\operatorname{Row}(A_2)=\operatorname{Row}(A_3)$ because elementary row operations do not change the row space.
- $\operatorname{Coll}(A_1)\neq\operatorname{Coll}(A_2)$, so elementary row operations can change the column space.

Each matrix has rank $2$ and nullity $1$.

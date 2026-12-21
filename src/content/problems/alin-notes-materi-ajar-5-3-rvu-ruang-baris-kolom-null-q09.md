---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 9
question_label: "Hubungan dependensi kolom-kolom"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 19)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Photographed slide page with handwritten annotations. The Coll(A) basis is printed, and the Row(A) and Null(A) bases are read from the handwriting and checked with SymPy."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diketahui

$$A=\begin{bmatrix}1&2&10\\0&1&0\\1&3&10\end{bmatrix}\qquad\text{dan}\qquad \operatorname{EBT}(A)=\begin{bmatrix}1&0&10\\0&1&0\\0&0&0\end{bmatrix}.$$

Pada matriks $A$ berlaku $c_3=10c_1$ dan $\{c_1,c_2\}$ bebas linier.

Tentukan basis $\operatorname{Row}(A)$, basis $\operatorname{Null}(A)$, dan basis $\operatorname{Coll}(A)$.

## Hint

Read the row space from the nonzero rows of $\operatorname{EBT}(A)$, solve $\operatorname{EBT}(A)x=0$ for the null space, and remember that a basis of the column space uses the pivot columns of the original $A$, not of $\operatorname{EBT}(A)$.

## Solution

Row space. The nonzero rows of $\operatorname{EBT}(A)$ are $(1,0,10)$ and $(0,1,0)$, so

$$\text{Basis } \operatorname{Row}(A)=\{(1,0,10),(0,1,0)\}.$$

Null space. From $\operatorname{EBT}(A)x=0$:

$$x_1+10x_3=0,\qquad x_2=0.$$

With the free parameter $x_3=c$, we get $x_1=-10c$ and $x_2=0$, so

$$\operatorname{Null}(A)=\left\{\begin{bmatrix}-10c\\0\\c\end{bmatrix}: c\in\mathbb{R}\right\}=\operatorname{span}\left\{\begin{bmatrix}-10\\0\\1\end{bmatrix}\right\},$$

and the basis is $\{(-10,0,1)\}$. The nullity is $1$.

Column space. The pivot columns of $\operatorname{EBT}(A)$ are columns $1$ and $2$, so the corresponding columns of $A$ form a basis:

$$\text{Basis } \operatorname{Coll}(A)=\left\{\begin{bmatrix}1\\0\\1\end{bmatrix},\begin{bmatrix}2\\1\\3\end{bmatrix}\right\}.$$

The third column is $10$ times the first, so it adds nothing. The rank is $2$, the nullity is $1$, and $2+1=3$.

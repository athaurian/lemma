---
id: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (Materi Ajar 5_3, Jan 2023)"
paper_slug: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1"
question_number: 3
question_label: "Contoh 22"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/18_Materi Ajar 5_3 RVU Ruang baris kolom null Januari 2023 (1).pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide states the consequences but no explicit question, so the task asks to justify the printed conclusions."
  - "Worked example with the answers printed on the slides. No rubric file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 22:

Diketahui

$$B=\begin{bmatrix}1&2&3\\6&1&5\\2&1&4\end{bmatrix},\qquad \operatorname{ebt}(B)=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}.$$

Tunjukkan bahwa $B$ mempunyai invers, lalu jelaskan mengapa $\operatorname{Coll}(B)=\operatorname{Row}(B)=\mathbb{R}^3$ dan $\operatorname{Null}(B)=\{0\}$.

## Hint

A square matrix is invertible when its determinant is nonzero, and then its reduced echelon form is the identity. A matrix whose reduced echelon form is the identity has independent columns and independent rows, and solving $Bx=0$ is then immediate.

## Solution

Compute the determinant:

$$\det(B)=1(1\cdot 4-5\cdot 1)-2(6\cdot 4-5\cdot 2)+3(6\cdot 1-1\cdot 2)=-1-28+12=-17\neq 0.$$

Because $\det(B)\neq 0$, the matrix $B$ is invertible, and reducing $B$ gives the identity:

$$\operatorname{ebt}(B)=I_3.$$

**Column and row spaces.** An invertible matrix has rank $3$. Its three columns are linearly independent, and three independent vectors in $\mathbb{R}^3$ form a basis of $\mathbb{R}^3$, so

$$\operatorname{Coll}(B)=\operatorname{span}\left\{\begin{bmatrix}1\\6\\2\end{bmatrix},\begin{bmatrix}2\\1\\1\end{bmatrix},\begin{bmatrix}3\\5\\4\end{bmatrix}\right\}=\mathbb{R}^3.$$

The same reasoning applies to the rows, which are also three independent vectors in $\mathbb{R}^3$:

$$\operatorname{Row}(B)=\operatorname{span}\{(1,2,3),(6,1,5),(2,1,4)\}=\mathbb{R}^3.$$

**Null space.** If $Bx=0$, multiplying by $B^{-1}$ gives

$$x=B^{-1}0=0.$$

So $Bx=0$ has only the trivial solution, and

$$\operatorname{Null}(B)=\{0\}.$$

This is the $n=3$ case of the rank-nullity relation: $\operatorname{rank}(B)+\operatorname{nulitas}(B)=3+0=3$.

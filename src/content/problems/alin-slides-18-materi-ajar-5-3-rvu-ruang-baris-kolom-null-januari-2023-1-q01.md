---
id: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (Materi Ajar 5_3, Jan 2023)"
paper_slug: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1"
question_number: 1
question_label: "Contoh 20"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/18_Materi Ajar 5_3 RVU Ruang baris kolom null Januari 2023 (1).pdf (p. 5-6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints no explicit question, so the task asks for the spaces that pages 5-6 display and discuss."
  - "Worked example with the answers printed on the slides. No rubric file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 20:

Untuk matriks-matriks berikut, tentukan $\operatorname{Coll}(A_i)$, $\operatorname{Row}(A_i)$, dan $\operatorname{Null}(A_i)$.

$$A_1=\begin{bmatrix}1&0&0\\0&1&0\\0&0&0\end{bmatrix},\qquad A_2=\begin{bmatrix}1&0&0\\0&0&0\\0&1&0\end{bmatrix},\qquad A_3=\begin{bmatrix}1&10&0\\0&1&0\\0&0&0\end{bmatrix}$$

## Hint

The column space is the span of the columns, the row space is the span of the rows, and the null space is the solution set of $A_ix=0$. The three matrices are row equivalent, so compare the three spaces across them.

## Solution

All three matrices reduce to the same echelon form:

$$\operatorname{ebt}(A_1)=\operatorname{ebt}(A_2)=\operatorname{ebt}(A_3)=\begin{bmatrix}1&0&0\\0&1&0\\0&0&0\end{bmatrix},$$

so $A_1$, $A_2$ and $A_3$ are row equivalent and all have rank $2$.

**Column spaces.** Reading the columns of each matrix:

$$\operatorname{Coll}(A_1)=\left\{\begin{bmatrix}a\\b\\0\end{bmatrix}:a,b\in\mathbb{R}\right\},\qquad \operatorname{Coll}(A_2)=\left\{\begin{bmatrix}a\\0\\b\end{bmatrix}:a,b\in\mathbb{R}\right\},\qquad \operatorname{Coll}(A_3)=\left\{\begin{bmatrix}a\\b\\0\end{bmatrix}:a,b\in\mathbb{R}\right\}.$$

For example, the columns of $A_3$ are $(1,0,0)$, $(10,1,0)$ and $(0,0,0)$, whose span is exactly the set of vectors $(a,b,0)$. Here $\operatorname{Coll}(A_1)=\operatorname{Coll}(A_3)$, but $\operatorname{Coll}(A_2)$ is a different plane: the row operations changed the column space.

**Row spaces.** The rows of each $A_i$ span the same plane:

$$\operatorname{Row}(A_1)=\operatorname{Row}(A_2)=\operatorname{Row}(A_3)=\{[a\ b\ 0]:a,b\in\mathbb{R}\}.$$

The rows of $A_1$ are $(1,0,0)$, $(0,1,0)$, $(0,0,0)$, and the extra rows of $A_2$ and $A_3$ are linear combinations of these.

**Null spaces.** Solving $A_ix=0$ with $x=(a,b,c)$:

- $A_1x=0$ gives $a=0$, $b=0$, and $c$ free.
- $A_2x=0$ gives $a=0$, $b=0$, and $c$ free.
- $A_3x=0$ gives $a+10b=0$ and $b=0$, hence $a=0$ and $c$ free.

So in every case the general solution is $a=0$, $b=0$, $c=t$ with $t\in\mathbb{R}$:

$$\operatorname{Null}(A_1)=\operatorname{Null}(A_2)=\operatorname{Null}(A_3)=\{(0,0,t):t\in\mathbb{R}\}=\operatorname{span}\{(0,0,1)\},$$

and the basis of the null space is $\{(0,0,1)\}$.

Conclusion: elementary row operations leave the row space and the null space unchanged, but they can change the column space.

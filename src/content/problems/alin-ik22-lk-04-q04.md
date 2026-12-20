---
id: "alin-ik22-lk-04-q04"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Basis, Ruang Baris, Ruang Kolom, Ruang Null (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-04"
question_number: 4
question_label: "4"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-04-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 2)"
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan $A = \begin{bmatrix} 1 & 2 & 4 & 2 \\ 2 & 1 & 2 & 0 \\ 3 & 2 & 0 & 1 \end{bmatrix}$

Tentukan

(a). Basis $Row(A)$

(b). Basis $Coll(A)$

(c). Basis $Null(A)$

(d). $rank(A)$

(e). $nulitas(A)$

## Hint

Reduce $A$ to echelon form. The nonzero rows give a row-space basis, the pivot columns point back to a column-space basis in $A$, and the free variable parametrizes the null space.

## Solution

Subtract $2R_1$ from $R_2$ and $3R_1$ from $R_3$:

$$\begin{bmatrix} 1 & 2 & 4 & 2 \\ 0 & -3 & -6 & -4 \\ 0 & -4 & -12 & -5 \end{bmatrix}$$

Scale $R_3$ by $3$ and subtract $4R_2$ to get the echelon form

$$U = \begin{bmatrix} 1 & 2 & 4 & 2 \\ 0 & -3 & -6 & -4 \\ 0 & 0 & -12 & 1 \end{bmatrix},$$

and clearing upward gives the reduced row echelon form

$$\begin{bmatrix} 1 & 0 & 0 & -\tfrac{2}{3} \\ 0 & 1 & 0 & \tfrac{3}{2} \\ 0 & 0 & 1 & -\tfrac{1}{12} \end{bmatrix}.$$

The echelon form has three pivots, in the first three columns.

(a) The nonzero rows of $U$ form a basis of $Row(A)$:

$$\{(1,2,4,2),\ (0,-3,-6,-4),\ (0,0,-12,1)\}.$$

(b) The pivot columns of $A$ form a basis of $Coll(A)$:

$$\{(1,2,3),\ (2,1,2),\ (4,2,0)\}.$$

(c) From the reduced form,

$$\begin{aligned} x_1 &= \tfrac{2}{3}x_4 \\ x_2 &= -\tfrac{3}{2}x_4 \\ x_3 &= \tfrac{1}{12}x_4 \end{aligned}$$

With $x_4 = 12t$,

$$\mathbf{x} = t\begin{bmatrix} 8 \\ -18 \\ 1 \\ 12 \end{bmatrix}, \qquad t \in \mathbb{R},$$

so a basis of $Null(A)$ is $\{(8,-18,1,12)\}$.

(d) $rank(A) = 3$, the number of pivots.

(e) $nulitas(A) = 4 - 3 = 1$, the number of free variables.

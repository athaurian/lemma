---
id: "alin-npc-lk-01-q05"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 5
question_label: "5"
points: 10
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-01-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

a. Jelaskan prosedur eliminasi Gauss Jordan.

b. Bentuklah persamaan matriks dan matriks *augmented* dari SPL berikut ini. Kemudian, Tentukan solusinya dengan menerapkan Metode Eliminasi Gauss-Jordan.

$$\begin{cases} 12x + 6y + 6z = 28 \\ 6x - 6y + 12z = 17 \\ 18x + 12y - 6z = 29 \end{cases}$$

## Hint

The procedure turns the augmented matrix into reduced row echelon form with pivots equal to 1 and zeros in every other entry of a pivot column.

## Solution

a. Prosedur eliminasi Gauss-Jordan:

1. Write the system as an augmented matrix $[A \mid b]$.
2. Find the leftmost column that contains a nonzero entry, the pivot column.
3. If necessary, swap rows to bring a nonzero entry to the pivot position.
4. Scale the pivot row so that the pivot becomes $1$.
5. Add suitable multiples of the pivot row to all other rows to make every other entry of the pivot column zero, above and below.
6. Repeat steps 2 to 5 on the remaining submatrix until the matrix is in reduced row echelon form.
7. Read the solution: each pivot column is a basic variable, the other columns are free variables. A row of the form $\left[\begin{array}{cccc|c} 0 & \cdots & 0 & b \end{array}\right]$ with $b \neq 0$ means the system is inconsistent.

b. The matrix equation is $A\mathbf{x} = \mathbf{b}$:

$$\begin{pmatrix} 12 & 6 & 6 \\ 6 & -6 & 12 \\ 18 & 12 & -6 \end{pmatrix} \begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 28 \\ 17 \\ 29 \end{pmatrix}$$

and the augmented matrix is

$$\left[\begin{array}{ccc|c} 12 & 6 & 6 & 28 \\ 6 & -6 & 12 & 17 \\ 18 & 12 & -6 & 29 \end{array}\right].$$

Applying Gauss-Jordan elimination:

$$\left[\begin{array}{ccc|c} 6 & 3 & 3 & 14 \\ 6 & -6 & 12 & 17 \\ 18 & 12 & -6 & 29 \end{array}\right] \quad \left(R_1 \leftarrow \tfrac{1}{2}R_1\right)$$

$$\left[\begin{array}{ccc|c} 6 & 3 & 3 & 14 \\ 0 & -9 & 9 & 3 \\ 0 & 3 & -15 & -13 \end{array}\right] \quad \left(R_2 \leftarrow R_2 - R_1,\ R_3 \leftarrow R_3 - 3R_1\right)$$

$$\left[\begin{array}{ccc|c} 6 & 3 & 3 & 14 \\ 0 & 1 & -1 & -\tfrac{1}{3} \\ 0 & 0 & -12 & -12 \end{array}\right] \quad \left(R_2 \leftarrow -\tfrac{1}{9}R_2,\ R_3 \leftarrow R_3 - 3R_2\right)$$

$$\left[\begin{array}{ccc|c} 6 & 3 & 0 & 11 \\ 0 & 1 & 0 & \tfrac{2}{3} \\ 0 & 0 & 1 & 1 \end{array}\right] \quad \left(R_3 \leftarrow -\tfrac{1}{12}R_3,\ R_1 \leftarrow R_1 - 3R_3,\ R_2 \leftarrow R_2 + R_3\right)$$

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & \tfrac{3}{2} \\ 0 & 1 & 0 & \tfrac{2}{3} \\ 0 & 0 & 1 & 1 \end{array}\right] \quad \left(R_1 \leftarrow R_1 - 3R_2,\ R_1 \leftarrow \tfrac{1}{6}R_1\right)$$

The reduced row echelon form has a pivot in every unknown column and no contradictory row, so the solution is unique:

$$x = \frac{3}{2}, \qquad y = \frac{2}{3}, \qquad z = 1.$$

Check in the first equation: $12 \cdot \frac{3}{2} + 6 \cdot \frac{2}{3} + 6 \cdot 1 = 18 + 4 + 6 = 28$.

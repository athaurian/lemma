---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 11
question_label: "Aturan Cramer"
points: null
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (pp. 30-32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Open-ended prompt: the slide asks students to supply their own example, so the answer below is one valid worked example."
---

## Problem

Mencari solusi dengan Aturan Cramer.

- Metode ini dapat diterapkan pada spl $A\mathbf{x} = \mathbf{b}$ dengan $A$ mempunyai invers.
- Solusi $x_i = \dfrac{\det(A_i)}{\det(A)}$, dengan $\det(A)$ dan $\det(A_i)$ berturut-turut determinan matriks $A$ dan $A_i$.
- $A_i$ adalah matriks yang diperoleh dari $A$ dengan mengganti kolom ke-$i$ dengan $\mathbf{b}$.

Bagaimana jika $\det(A) = 0$? Berikan contoh spl dan penyelesaiannya menggunakan Aturan Cramer. Perhatikan syarat agar Aturan Cramer dapat diterapkan, yaitu jika $\det(A) \neq 0$.

## Hint

If $\det(A) = 0$ the formula divides by zero, so Cramer's rule does not apply: the system may have no solution or infinitely many. For the example, pick a matrix with a nonzero determinant and replace one column at a time by $\mathbf{b}$.

## Solution

When $\det(A) = 0$ the matrix $A$ has no inverse and Cramer's rule cannot be used. The system $A\mathbf{x} = \mathbf{b}$ is then either inconsistent or has infinitely many solutions, and it must be decided by row reduction instead.

Example:
$$\begin{aligned} x + y + z &= 6 \\ 2x - y + z &= 3 \\ x + 2y - z &= 2 \end{aligned}$$
Here
$$A = \begin{bmatrix} 1 & 1 & 1 \\ 2 & -1 & 1 \\ 1 & 2 & -1 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 6 \\ 3 \\ 2 \end{bmatrix},$$
and
$$\det(A) = 1(1 - 2) - 1(-2 - 1) + 1(4 + 1) = -1 + 3 + 5 = 7 \neq 0.$$
Replacing the columns one at a time:
$$\begin{aligned} \det(A_1) &= \begin{vmatrix} 6 & 1 & 1 \\ 3 & -1 & 1 \\ 2 & 2 & -1 \end{vmatrix} = 6(1 - 2) - 1(-3 - 2) + 1(6 + 2) = -6 + 5 + 8 = 7, \\ \det(A_2) &= \begin{vmatrix} 1 & 6 & 1 \\ 2 & 3 & 1 \\ 1 & 2 & -1 \end{vmatrix} = 1(-3 - 2) - 6(-2 - 1) + 1(4 - 3) = -5 + 18 + 1 = 14, \\ \det(A_3) &= \begin{vmatrix} 1 & 1 & 6 \\ 2 & -1 & 3 \\ 1 & 2 & 2 \end{vmatrix} = 1(-2 - 6) - 1(4 - 3) + 6(4 + 1) = -8 - 1 + 30 = 21. \end{aligned}$$
Therefore
$$x = \frac{7}{7} = 1, \qquad y = \frac{14}{7} = 2, \qquad z = \frac{21}{7} = 3.$$

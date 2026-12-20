---
id: "alin-quiz-01-undated-q01"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear - Aturan Cramer dan Invers dengan Adjoin (27 September 2018)"
paper_slug: "alin-quiz-01-undated"
question_number: 1
question_label: "(a)-(b)"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-01-undated-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Quiz 1 Aturan Cramer dan Inverse dengan Adjoin.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed header reads 'Kui1 #1' and no point weights are printed."
  - "Academic year and term come from the header 'Aljabar Linear, Gasal 2018/2019', and the page is dated 27 September 2018."
---

## Problem

(a) Tentukan penyelesaian SPL $A\mathbf{x} = \mathbf{b}$ dengan Aturan Cramer.

(b) Tentukan inverse matris $A$ dengan menggunakan Adjoin

$$A = \begin{bmatrix} 1 & 0 & -2 \\ 0 & 1 & 4 \\ 0 & -1 & -1 \end{bmatrix}, \qquad \vec{b} = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$$

## Hint

Apply Cramer's rule $x_i = \frac{\det A_i}{\det A}$, replacing column $i$ of $A$ by $\vec{b}$ one at a time, and invert with $A^{-1} = \frac{1}{\det A}\operatorname{adj}(A)$, where $\operatorname{adj}(A)$ is the transpose of the cofactor matrix.

## Solution

(a) Expand $\det A$ along the first row:

$$\det A = 1\begin{vmatrix} 1 & 4 \\ -1 & -1 \end{vmatrix} - 0\begin{vmatrix} 0 & 4 \\ 0 & -1 \end{vmatrix} + (-2)\begin{vmatrix} 0 & 1 \\ 0 & -1 \end{vmatrix} = 3 - 0 + 0 = 3.$$

Replace one column of $A$ by $\vec{b}$ at a time:

$$A_1 = \begin{bmatrix} 1 & 0 & -2 \\ 0 & 1 & 4 \\ 1 & -1 & -1 \end{bmatrix}, \quad \det A_1 = 5,$$

$$A_2 = \begin{bmatrix} 1 & 1 & -2 \\ 0 & 0 & 4 \\ 0 & 1 & -1 \end{bmatrix}, \quad \det A_2 = -4,$$

$$A_3 = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & -1 & 1 \end{bmatrix}, \quad \det A_3 = 1.$$

Cramer's rule gives

$$\mathbf{x} = \begin{bmatrix} \frac{\det A_1}{\det A} \\ \frac{\det A_2}{\det A} \\ \frac{\det A_3}{\det A} \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 5 \\ -4 \\ 1 \end{bmatrix} = \begin{bmatrix} \frac{5}{3} \\ -\frac{4}{3} \\ \frac{1}{3} \end{bmatrix}.$$

(b) Each cofactor $C_{ij}$ is the signed determinant of the $2 \times 2$ minor left after deleting row $i$ and column $j$. Collecting all nine,

$$C = \begin{bmatrix} 3 & 0 & 0 \\ 2 & -1 & 1 \\ 2 & -4 & 1 \end{bmatrix}, \qquad \operatorname{adj}(A) = C^{T} = \begin{bmatrix} 3 & 2 & 2 \\ 0 & -1 & -4 \\ 0 & 1 & 1 \end{bmatrix}.$$

For example $C_{11} = \begin{vmatrix} 1 & 4 \\ -1 & -1 \end{vmatrix} = 3$ and $C_{21} = -\begin{vmatrix} 0 & -2 \\ -1 & -1 \end{vmatrix} = 2$. Therefore

$$A^{-1} = \frac{1}{\det A}\operatorname{adj}(A) = \frac{1}{3}\begin{bmatrix} 3 & 2 & 2 \\ 0 & -1 & -4 \\ 0 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & \frac{2}{3} & \frac{2}{3} \\ 0 & -\frac{1}{3} & -\frac{4}{3} \\ 0 & \frac{1}{3} & \frac{1}{3} \end{bmatrix}.$$

As a check, $A A^{-1} = I_3$ and $A^{-1}\vec{b} = \begin{bmatrix} \frac{5}{3} \\ -\frac{4}{3} \\ \frac{1}{3} \end{bmatrix}$, which matches (a).
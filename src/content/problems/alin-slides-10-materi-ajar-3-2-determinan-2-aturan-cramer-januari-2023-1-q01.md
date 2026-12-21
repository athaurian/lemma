---
id: "alin-slides-10-materi-ajar-3-2-determinan-2-aturan-cramer-januari-2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan 2 dan Aturan Cramer (Materi Ajar 3_2, Januari 2023)"
paper_slug: "alin-slides-10-materi-ajar-3-2-determinan-2-aturan-cramer-januari-2023-1"
question_number: 1
question_label: "Contoh 6"
points: null
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-10-materi-ajar-3-2-determinan-2-aturan-cramer-januari-2023-1-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/10_Materi Ajar 3_2 Determinan 2 Aturan Cramer Januari 2023 (1).pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide prints det(A1) = -10, det(A2) = -20, det(A3) = 10 and (x, y, z) = (1, 2, -1). Those are the values for the same system with third right-hand side -3; with the printed right-hand side 3 the determinants are -4, 10, -8 and the solution is (2/5, -1, 4/5)."
---

## Problem

Contoh 6:

Spl

$$\begin{aligned} x + y + 2z &= 1 \\ 2x - y - z &= 1 \\ x - y + 2z &= 3 \end{aligned}$$

Spl dalam persamaan matriks

$$A = \begin{pmatrix} 1 & 1 & 2 \\ 2 & -1 & -1 \\ 1 & -1 & 2 \end{pmatrix}, \qquad x = \begin{pmatrix} x \\ y \\ z \end{pmatrix}, \qquad b = \begin{pmatrix} 1 \\ 1 \\ 3 \end{pmatrix}$$

## Hint

Cramer's rule (Aturan Cramer): $x_j = \dfrac{\det(A_j)}{\det(A)}$, where $A_j$ is $A$ with column $j$ replaced by $b$. Compute the four determinants and divide.

## Solution

Expanding $\det(A)$ along the first row:

$$\det(A) = 1\begin{vmatrix} -1 & -1 \\ -1 & 2 \end{vmatrix} - 1\begin{vmatrix} 2 & -1 \\ 1 & 2 \end{vmatrix} + 2\begin{vmatrix} 2 & -1 \\ 1 & -1 \end{vmatrix} = (-3) - 5 - 2 = -10.$$

Replacing one column at a time by $b$:

$$A_1 = \begin{pmatrix} 1 & 1 & 2 \\ 1 & -1 & -1 \\ 3 & -1 & 2 \end{pmatrix}, \qquad \det(A_1) = -4,$$

$$A_2 = \begin{pmatrix} 1 & 1 & 2 \\ 2 & 1 & -1 \\ 1 & 3 & 2 \end{pmatrix}, \qquad \det(A_2) = 10,$$

$$A_3 = \begin{pmatrix} 1 & 1 & 1 \\ 2 & -1 & 1 \\ 1 & -1 & 3 \end{pmatrix}, \qquad \det(A_3) = -8.$$

Therefore

$$x = \frac{\det(A_1)}{\det(A)} = \frac{-4}{-10} = \frac{2}{5}, \qquad y = \frac{\det(A_2)}{\det(A)} = \frac{10}{-10} = -1, \qquad z = \frac{\det(A_3)}{\det(A)} = \frac{-8}{-10} = \frac{4}{5}.$$

Check: $x + y + 2z = \frac{2}{5} - 1 + \frac{8}{5} = 1$, $2x - y - z = \frac{4}{5} + 1 - \frac{4}{5} = 1$, and $x - y + 2z = \frac{2}{5} + 1 + \frac{8}{5} = 3$.

The slide prints $\det(A_1) = -10$, $\det(A_2) = -20$, $\det(A_3) = 10$ and $x = 1$, $y = 2$, $z = -1$. Those numbers solve the system whose third right-hand side is $-3$ instead of $3$: with $b = (1, 1, -3)^T$ the determinants are exactly $-10$, $-20$, $10$ and the solution is $(1, 2, -1)$. The problem statement keeps the printed right-hand side $3$, for which the correct solution is $\left(\frac{2}{5}, -1, \frac{4}{5}\right)$.

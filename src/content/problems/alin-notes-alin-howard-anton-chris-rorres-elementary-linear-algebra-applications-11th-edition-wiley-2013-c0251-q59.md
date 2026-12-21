---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 59
question_label: "4.8 Exercise 28"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q59.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

What conditions must be satisfied by $b_1, b_2, b_3, b_4$, and $b_5$ for the overdetermined linear system

$$\begin{aligned} x_1 - 3x_2 &= b_1 \\ x_1 - 2x_2 &= b_2 \\ x_1 + x_2 &= b_3 \\ x_1 - 4x_2 &= b_4 \\ x_1 + 5x_2 &= b_5 \end{aligned}$$

to be consistent?

## Hint

$\mathbf{b}$ must lie in the column space of the $5 \times 2$ coefficient matrix. Compute the null space of $A^T$ and require $\mathbf{b}$ to be orthogonal to it.

## Solution

The coefficient matrix is

$$A = \begin{bmatrix} 1 & -3 \\ 1 & -2 \\ 1 & 1 \\ 1 & -4 \\ 1 & 5 \end{bmatrix}$$

with rank 2. Its left null space has dimension $5 - 2 = 3$ and is spanned by $(3, -4, 1, 0, 0)$, $(-2, 1, 0, 1, 0)$, and $(7, -8, 0, 0, 1)$. The system is consistent exactly when $\mathbf{b}$ is orthogonal to these vectors, that is,

$$\begin{aligned} 3b_1 - 4b_2 + b_3 &= 0 \\ -2b_1 + b_2 + b_4 &= 0 \\ 7b_1 - 8b_2 + b_5 &= 0 \end{aligned}$$

Equivalently $b_3 = -3b_1 + 4b_2$, $b_4 = 2b_1 - b_2$, and $b_5 = -7b_1 + 8b_2$.

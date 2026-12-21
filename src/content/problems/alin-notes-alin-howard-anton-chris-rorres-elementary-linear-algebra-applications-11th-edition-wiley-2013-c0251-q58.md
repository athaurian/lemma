---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 58
question_label: "4.8 Exercise 27"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q58.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, state whether the system is overdetermined or underdetermined. If overdetermined, find all values of the $b$'s for which it is inconsistent, and if underdetermined, find all values of the $b$'s for which it is inconsistent and all values for which it has infinitely many solutions.

(a) $\begin{bmatrix} 1 & -1 \\ -3 & 1 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} b_1 \\ b_2 \\ b_3 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & -3 & 4 \\ -2 & -6 & 8 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} b_1 \\ b_2 \end{bmatrix}$

(c) $\begin{bmatrix} 1 & -3 & 0 \\ -1 & 1 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} b_1 \\ b_2 \end{bmatrix}$

## Hint

Compare the number of equations with the number of unknowns, then compare $\operatorname{rank}(A)$ with $\operatorname{rank}[A \mid \mathbf{b}]$ in each case.

## Solution

**(a)** This is overdetermined: 3 equations in 2 unknowns. The coefficient matrix has rank 2, and $\mathbf{b}$ is in its column space exactly when it is orthogonal to a basis vector of the left null space. Since $(\tfrac{3}{2}, \tfrac{1}{2}, 1)$ is in the null space of $A^T$, the system is consistent exactly when

$$\tfrac{3}{2}b_1 + \tfrac{1}{2}b_2 + b_3 = 0, \quad \text{that is,} \quad 3b_1 + b_2 + 2b_3 = 0.$$

So it is inconsistent exactly when $3b_1 + b_2 + 2b_3 \neq 0$.

**(b)** This is underdetermined: 2 equations in 3 unknowns. The two rows are linearly independent, so the coefficient matrix has rank 2, equal to the number of equations. The system is therefore consistent for every $\mathbf{b}$, and since $3 - 2 = 1$ parameter remains, it has infinitely many solutions for every $\mathbf{b}$.

**(c)** This is underdetermined: 2 equations in 3 unknowns. Again the rows are independent, so the system is consistent for every $\mathbf{b}$ and has infinitely many solutions for every $\mathbf{b}$.

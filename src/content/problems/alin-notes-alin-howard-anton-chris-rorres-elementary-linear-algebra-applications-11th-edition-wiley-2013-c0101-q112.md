---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that $(x_1, y_1)$, $(x_2, y_2)$, and $(x_3, y_3)$ are collinear points if and only if
$$\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = 0.$$

## Hint

A zero determinant means the rows are linearly dependent, and a linear relation among the rows is exactly a line equation through the three points.

## Solution

Write $D = \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}$.

($\Rightarrow$) Suppose the three points lie on a line $\alpha x + \beta y + \gamma = 0$ with $(\alpha, \beta) \neq (0,0)$. Then the nonzero vector $(\alpha, \beta, \gamma)^{T}$ is annihilated by each row $(x_i, y_i, 1)$, so the rows of the matrix are linearly dependent and $D = 0$.

($\Leftarrow$) Suppose $D = 0$. Then the rows are linearly dependent, so there exist $\alpha, \beta, \gamma$, not all zero, with
$$\alpha x_i + \beta y_i + \gamma = 0 \quad \text{for } i = 1, 2, 3.$$
If $\alpha = \beta = 0$, then $\gamma \neq 0$ and the equations give $\gamma = 0$, a contradiction. Hence $(\alpha, \beta) \neq (0,0)$, the equation $\alpha x + \beta y + \gamma = 0$ is a genuine line, and all three points lie on it. Therefore the points are collinear.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.19 (Warps and Morphs)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1019"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q23.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 719 / book p. 705)"
rubric_files: []
has_diagram: false
---

## Problem

Find the $2 \times 2$ matrix $M$ and two-dimensional vector $\mathbf{b}$ that define the affine transformation that maps the three vectors $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$ to the three vectors $\mathbf{w}_1$, $\mathbf{w}_2$, and $\mathbf{w}_3$. Do this by setting up a system of six linear equations for the four entries of the matrix $M$ and the two entries of the vector $\mathbf{b}$.

(a) $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$, $\mathbf{w}_1 = \begin{bmatrix} 4 \\ 3 \end{bmatrix}$, $\mathbf{w}_2 = \begin{bmatrix} 9 \\ 5 \end{bmatrix}$, $\mathbf{w}_3 = \begin{bmatrix} 5 \\ 3 \end{bmatrix}$

(b) $\mathbf{v}_1 = \begin{bmatrix} -2 \\ 2 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$, $\mathbf{w}_1 = \begin{bmatrix} -8 \\ 1 \end{bmatrix}$, $\mathbf{w}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$, $\mathbf{w}_3 = \begin{bmatrix} 5 \\ 4 \end{bmatrix}$

(c) $\mathbf{v}_1 = \begin{bmatrix} -2 \\ 1 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 3 \\ 5 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{w}_1 = \begin{bmatrix} 0 \\ -2 \end{bmatrix}$, $\mathbf{w}_2 = \begin{bmatrix} 5 \\ 2 \end{bmatrix}$, $\mathbf{w}_3 = \begin{bmatrix} 3 \\ -3 \end{bmatrix}$

(d) $\mathbf{v}_1 = \begin{bmatrix} 0 \\ 2 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 2 \\ 2 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} -4 \\ -2 \end{bmatrix}$, $\mathbf{w}_1 = \begin{bmatrix} 5/2 \\ -1 \end{bmatrix}$, $\mathbf{w}_2 = \begin{bmatrix} 7/2 \\ 3 \end{bmatrix}$, $\mathbf{w}_3 = \begin{bmatrix} -7/2 \\ -9 \end{bmatrix}$

## Hint

Write $\mathbf{w}_i = M\mathbf{v}_i+\mathbf{b}$ in components with $M = \begin{bmatrix} m_{11} & m_{12} \\ m_{21} & m_{22} \end{bmatrix}$ and $\mathbf{b} = (b_1, b_2)^T$, collect the six equations, and eliminate $\mathbf{b}$ by subtracting one pair of equations from another.

## Solution

Writing $M = \begin{bmatrix} m_{11} & m_{12} \\ m_{21} & m_{22} \end{bmatrix}$ and $\mathbf{b} = \begin{bmatrix} b_1 \\ b_2 \end{bmatrix}$, each pair $\mathbf{w}_i = M\mathbf{v}_i + \mathbf{b}$ gives two scalar equations, so there are six equations for the six unknowns.

(a) $M = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.

(b) $M = \begin{bmatrix} 3 & -1 \\ 1 & 1 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$.

(c) $M = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I$, $\mathbf{b} = \begin{bmatrix} 2 \\ -3 \end{bmatrix}$.

(d) $M = \begin{bmatrix} 1/2 & 1 \\ 2 & 0 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 1/2 \\ -1 \end{bmatrix}$.

In each case substituting the three vectors confirms the mapping.

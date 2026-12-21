---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex64"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 401 / book p. 387)"
rubric_files: []
has_diagram: false
---

## Problem

27. Find the orthogonal projection of $\mathbf{u} = (5, 6, 7, 2)$ on the solution space of the homogeneous linear system
$$\begin{aligned} x_1 + x_2 + x_3 &= 0 \\ 2x_2 + x_3 + x_4 &= 0 \end{aligned}$$

## Hint

Find a basis of the solution space, then project onto its span with the formula $A(A^TA)^{-1}A^T\mathbf{u}$ for the matrix $A$ whose columns are the basis vectors.

## Solution

Put the system in general form. With $x_2 = s$ and $x_3 = t$ we get $x_1 = -s - t$ and $x_4 = -2s - t$, so
$$x = s\begin{bmatrix} -1 \\ 1 \\ 0 \\ -2 \end{bmatrix} + t\begin{bmatrix} -1 \\ 0 \\ 1 \\ -1 \end{bmatrix}.$$
Thus the solution space is the column space of $A = \begin{bmatrix} -1 & -1 \\ 1 & 0 \\ 0 & 1 \\ -2 & -1 \end{bmatrix}$. Then
$$A^TA = \begin{bmatrix} 6 & 3 \\ 3 & 3 \end{bmatrix}, \qquad A^T\mathbf{u} = \begin{bmatrix} -3 \\ 0 \end{bmatrix}, \qquad (A^TA)^{-1}A^T\mathbf{u} = \begin{bmatrix} -1 \\ 1 \end{bmatrix},$$
so the projection is
$$-\begin{bmatrix} -1 \\ 1 \\ 0 \\ -2 \end{bmatrix} + \begin{bmatrix} -1 \\ 0 \\ 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 0 \\ -1 \\ 1 \\ 1 \end{bmatrix}.$$
Check: $(0,-1,1,1)$ satisfies both equations, and $\mathbf{u} - (0,-1,1,1) = (5,7,6,1)$ is orthogonal to both basis vectors.

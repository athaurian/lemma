---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 70
question_label: "T1"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q70.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 202)"
rubric_files: []
has_diagram: false
---

## Problem

Recall from Theorem 1.3.1 that a product $A\mathbf{x}$ can be expressed as a linear combination of the column vectors of the matrix $A$ in which the coefficients are the entries of $\mathbf{x}$. Use matrix multiplication to compute
$$\mathbf{v} = 6(8, -2, 1, -4) + 17(-3, 9, 11, 6) - 9(13, -1, 2, 4).$$

## Hint

Put the three vectors as columns of a matrix $A$ and multiply by $\mathbf{x} = (6, 17, -9)^T$.

## Solution

Take
$$A = \begin{bmatrix} 8 & -3 & 13 \\ -2 & 9 & -1 \\ 1 & 11 & 2 \\ -4 & 6 & 4 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 6 \\ 17 \\ -9 \end{bmatrix}.$$
Then
$$A\mathbf{x} = \begin{bmatrix} 48 - 51 - 117 \\ -12 + 153 + 9 \\ 6 + 187 - 18 \\ -24 + 102 - 36 \end{bmatrix} = \begin{bmatrix} -120 \\ 150 \\ 175 \\ 42 \end{bmatrix},$$
so $\mathbf{v} = (-120, 150, 175, 42)$.

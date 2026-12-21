---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q221"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 221
question_label: "T2"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q221.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files: []
has_diagram: false
---

## Problem

Given that the matrix for a linear transformation $T: \mathbb{R}^4 \to \mathbb{R}^4$ relative to the standard basis $B = \{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3, \mathbf{e}_4\}$ for $\mathbb{R}^4$ is
$$\begin{bmatrix} 1 & 2 & 0 & 1 \\ 3 & 0 & -1 & 2 \\ 2 & 5 & 3 & 1 \\ 1 & 2 & 1 & 3 \end{bmatrix}$$
find the matrix for $T$ relative to the basis
$$B' = \{\mathbf{e}_1, \mathbf{e}_1 + \mathbf{e}_2, \mathbf{e}_1 + \mathbf{e}_2 + \mathbf{e}_3, \mathbf{e}_1 + \mathbf{e}_2 + \mathbf{e}_3 + \mathbf{e}_4\}.$$

## Hint

If $Q$ has the $B'$ vectors as columns, the new matrix is $Q^{-1}AQ$.

## Solution

Let
$$Q = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 1 & 1 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$
have the $B'$ vectors as columns, and let $A$ be the given matrix. The matrix of $T$ relative to $B'$ is
$$Q^{-1}AQ = \begin{bmatrix} -2 & 0 & 1 & 0 \\ 1 & -4 & -8 & -7 \\ 1 & 4 & 6 & 4 \\ 1 & 3 & 4 & 7 \end{bmatrix}.$$

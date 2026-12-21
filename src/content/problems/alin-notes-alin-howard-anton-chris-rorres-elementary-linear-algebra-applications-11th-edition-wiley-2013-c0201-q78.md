---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 78
question_label: "6"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q78.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files: []
has_diagram: false
---

## Problem

Determine all values of $k$ for which the following matrices are linearly independent in $M_{22}$.
$$\begin{bmatrix} 1 & 0 \\ 1 & k \end{bmatrix}, \quad \begin{bmatrix} -1 & 0 \\ k & 1 \end{bmatrix}, \quad \begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix}$$

## Hint

Flatten to vectors in $\mathbb{R}^4$. Because every matrix has a 0 in the same position, compute the $3 \times 3$ determinant of the nonzero entries.

## Solution

The coordinate vectors in $\mathbb{R}^4$ are $(1, 0, 1, k)$, $(-1, 0, k, 1)$, $(2, 0, 1, 3)$. All have second coordinate $0$, so independence is decided by the determinant
$$\begin{vmatrix} 1 & 1 & k \\ -1 & k & 1 \\ 2 & 1 & 3 \end{vmatrix} = -2(k - 2)(k + 1),$$
where the rows are the first, third, and fourth coordinates of the three vectors. The determinant is nonzero exactly when $k \neq 2$ and $k \neq -1$. So the matrices are linearly independent for every real $k$ except $k = 2$ and $k = -1$.

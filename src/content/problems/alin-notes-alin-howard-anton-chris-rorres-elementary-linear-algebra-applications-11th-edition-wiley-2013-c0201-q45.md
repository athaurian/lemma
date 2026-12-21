---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 45
question_label: "11"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, determine whether the vectors span $\mathbb{R}^3$.

(a) $\mathbf{v}_1 = (2, 2, 2)$, $\mathbf{v}_2 = (0, 0, 3)$, $\mathbf{v}_3 = (0, 1, 1)$

(b) $\mathbf{v}_1 = (2, -1, 3)$, $\mathbf{v}_2 = (4, 1, 2)$, $\mathbf{v}_3 = (8, -1, 8)$

## Hint

Three vectors in $\mathbb{R}^3$ span exactly when the matrix with them as columns has nonzero determinant.

## Solution

(a) The determinant of the matrix with columns $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ is
$$\begin{vmatrix} 2 & 0 & 0 \\ 2 & 0 & 1 \\ 2 & 3 & 1 \end{vmatrix} = 2(0 \cdot 1 - 1 \cdot 3) = -6 \neq 0,$$
so the vectors are linearly independent and hence span $\mathbb{R}^3$.

(b) The determinant is
$$\begin{vmatrix} 2 & 4 & 8 \\ -1 & 1 & -1 \\ 3 & 2 & 8 \end{vmatrix} = 0,$$
so the vectors are linearly dependent and do not span $\mathbb{R}^3$. For instance, the third column is twice the first.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 11. (a) The vectors span $\mathbb{R}^3$ (b) The vectors do not span $\mathbb{R}^3$

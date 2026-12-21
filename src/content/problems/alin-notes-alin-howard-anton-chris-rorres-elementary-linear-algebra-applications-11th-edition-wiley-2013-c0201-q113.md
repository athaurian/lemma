---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 113
question_label: "T1"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q113.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Devise three different methods for using your technology utility to determine whether a set of vectors in $\mathbb{R}^n$ is linearly independent, and then use each of those methods to determine whether the following vectors are linearly independent.
$$\mathbf{v}_1 = (4, -5, 2, 6), \quad \mathbf{v}_2 = (2, -2, 1, 3), \quad \mathbf{v}_3 = (6, -3, 3, 9), \quad \mathbf{v}_4 = (4, -1, 5, 6)$$

## Hint

Three standard tests: rank of the matrix, determinant for a square matrix, and solving $A\mathbf{x} = \mathbf{0}$.

## Solution

Form the matrix with the vectors as columns:
$$A = \begin{bmatrix} 4 & 2 & 6 & 4 \\ -5 & -2 & -3 & -1 \\ 2 & 1 & 3 & 5 \\ 6 & 3 & 9 & 6 \end{bmatrix}.$$
Row reduction gives $\operatorname{rank}(A) = 3 < 4$, and the homogeneous system $A\mathbf{x} = \mathbf{0}$ has a nontrivial solution (for example, the third column is twice the second plus... the columns are dependent). Equivalently, the columns are four vectors in $\mathbb{R}^4$ with rank 3, so they are linearly dependent.

Three technology methods that all give this answer: compute the rank of $A$, solve $A\mathbf{x} = \mathbf{0}$ and look for free variables, or (for four vectors in $\mathbb{R}^4$) compute $\det(A) = 0$.

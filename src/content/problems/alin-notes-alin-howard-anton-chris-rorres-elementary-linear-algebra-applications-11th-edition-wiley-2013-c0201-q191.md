---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q191"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 191
question_label: "T1"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q191.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 229)"
rubric_files: []
has_diagram: false
---

## Problem

Devise three different procedures for using your technology utility to determine the dimension of the subspace spanned by a set of vectors in $\mathbb{R}^n$, and then use each of those procedures to determine the dimension of the subspace of $\mathbb{R}^5$ spanned by the vectors
$$\mathbf{v}_1 = (2, 2, -1, 0, 1), \quad \mathbf{v}_2 = (-1, -1, 2, -3, 1), \quad \mathbf{v}_3 = (1, 1, -2, 0, -1), \quad \mathbf{v}_4 = (0, 0, 1, 1, 1)$$

## Hint

The dimension is the rank of the matrix with these vectors as rows (or columns).

## Solution

Form the matrix $A$ with the vectors as rows:
$$A = \begin{bmatrix} 2 & 2 & -1 & 0 & 1 \\ -1 & -1 & 2 & -3 & 1 \\ 1 & 1 & -2 & 0 & -1 \\ 0 & 0 & 1 & 1 & 1 \end{bmatrix}.$$
Three procedures that all give the dimension are: count the pivot columns in the row echelon form of $A$, count the nonzero rows of the row echelon form, or compute $\dim(\text{column space}) = \operatorname{rank}(A)$. All give $\operatorname{rank}(A) = 3$, for example with $\mathbf{v}_3 = -\mathbf{v}_2$? The reduction shows that $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_4$ are independent while $\mathbf{v}_3$ is a combination of them, so the dimension is $3$.

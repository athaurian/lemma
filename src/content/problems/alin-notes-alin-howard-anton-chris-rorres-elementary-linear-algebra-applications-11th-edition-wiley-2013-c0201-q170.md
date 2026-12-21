---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q170"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 170
question_label: "18"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q170.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files: []
has_diagram: false
---

## Problem

Find a basis for the subspace of $\mathbb{R}^4$ that is spanned by the vectors
$$\mathbf{v}_1 = (1, 1, 1, 1), \quad \mathbf{v}_2 = (2, 2, 2, 0), \quad \mathbf{v}_3 = (0, 0, 0, 3), \quad \mathbf{v}_4 = (3, 3, 3, 4)$$

## Hint

Row-reduce the matrix with these vectors as rows.

## Solution

Every vector has the form $(a, a, a, b)$. Row reduction of
$$\begin{bmatrix} 1 & 1 & 1 & 1 \\ 2 & 2 & 2 & 0 \\ 0 & 0 & 0 & 3 \\ 3 & 3 & 3 & 4 \end{bmatrix}$$
gives rank $2$, and $\{\mathbf{v}_1, \mathbf{v}_3\}$ is a basis: $\mathbf{v}_2 = 2\mathbf{v}_1 - \tfrac{2}{3}\mathbf{v}_3$ and $\mathbf{v}_4 = 3\mathbf{v}_1 + \tfrac{1}{3}\mathbf{v}_3$.

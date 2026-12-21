---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 172
question_label: "20"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q172.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, let $T_A$ be multiplication by $A$ and find the dimension of the subspace $\mathbb{R}^4$ consisting of all vectors $\mathbf{x}$ for which $T_A(\mathbf{x}) = \mathbf{0}$.

(a) $A = \begin{bmatrix} 1 & 0 & 2 & -1 \\ -1 & 4 & 0 & 0 \end{bmatrix}$

(b) $A = \begin{bmatrix} 0 & 0 & 1 & 1 \\ -1 & 1 & 0 & 0 \\ 1 & 0 & 0 & 1 \end{bmatrix}$

## Hint

Compute $4 - \operatorname{rank}(A)$ in each part.

## Solution

(a) The two rows are independent, so $\operatorname{rank}(A) = 2$ and the null space has dimension $4 - 2 = 2$.

(b) The three rows are independent, so $\operatorname{rank}(A) = 3$ and the null space has dimension $4 - 3 = 1$.

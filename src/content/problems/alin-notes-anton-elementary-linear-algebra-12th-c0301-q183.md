---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 183
question_label: "5.3 Exercise 32"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 337 / book p. 323)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove Theorem 5.3.2.

## Hint

Theorem 5.3.2 states that $\overline{\overline{A}} = A$, that $\overline{A^{T}} = \left(\overline{A}\right)^{T}$, and that $\overline{AB} = \overline{A}\,\overline{B}$ for a complex $m \times k$ matrix $A$ and a complex $k \times n$ matrix $B$. Work entry by entry.

## Solution

Write $A = [a_{ij}]$ and $B = [b_{ij}]$.

(a) The $(i, j)$ entry of $\overline{\overline{A}}$ is the conjugate of the conjugate of $a_{ij}$:

$$\left(\overline{\overline{A}}\right)_{ij} = \overline{\overline{a_{ij}}} = a_{ij},$$

so $\overline{\overline{A}} = A$.

(b) The $(i, j)$ entry of $\overline{A^{T}}$ is $\overline{(A^{T})_{ij}} = \overline{a_{ji}}$, and the $(i, j)$ entry of $\left(\overline{A}\right)^{T}$ is $\left(\overline{A}\right)_{ji} = \overline{a_{ji}}$. The entries agree, so $\overline{A^{T}} = \left(\overline{A}\right)^{T}$.

(c) The $(i, j)$ entry of $\overline{AB}$ is the conjugate of $\sum_{r} a_{ir}b_{rj}$. Conjugating a sum and a product of complex numbers distributes over each term, so

$$\left(\overline{AB}\right)_{ij} = \overline{\sum_{r} a_{ir}b_{rj}} = \sum_{r} \overline{a_{ir}}\,\overline{b_{rj}} = \left(\overline{A}\,\overline{B}\right)_{ij}.$$

Hence $\overline{AB} = \overline{A}\,\overline{B}$.

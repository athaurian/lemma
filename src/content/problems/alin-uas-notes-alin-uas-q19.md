---
id: "alin-uas-notes-alin-uas-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 19
question_label: "Review (1)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah setiap himpunan ortogonal bebas linear?

## Hint

Check whether an orthogonal set is allowed to contain the zero vector, and then prove the usual statement for sets whose vectors are all nonzero.

## Solution

No (tidak), not for every orthogonal set.

**Counterexample.** In $\mathbb{R}^2$ take $S = \left\{ \begin{bmatrix} 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 0 \end{bmatrix} \right\}$. It is orthogonal, since $\bar{0}$ is orthogonal to every vector, but it is not linearly independent: $1 \cdot \bar{0} + 0 \cdot \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \bar{0}$ is a nontrivial combination.

**What is true:** if $S$ is orthogonal and does not contain $\bar{0}$, then $S$ is linearly independent. Suppose $\sum_i c_i\bar{v}_i = \bar{0}$. Taking the inner product with $\bar{v}_j$:
$$0 = \Big\langle \sum_i c_i\bar{v}_i, \bar{v}_j \Big\rangle = c_j\langle \bar{v}_j, \bar{v}_j \rangle,$$
and $\langle \bar{v}_j, \bar{v}_j \rangle \ne 0$ because $\bar{v}_j \ne \bar{0}$, so $c_j = 0$ for every $j$.

In particular every orthonormal set is linearly independent, since all its vectors have norm $1$.
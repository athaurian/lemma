---
id: "alin-uas-notes-alin-uas-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 20
question_label: "Review (2)"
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

Apakah setiap himpunan bebas linear ortogonal?

## Hint

Look for the smallest linearly independent set that is not orthogonal: two non-perpendicular vectors in $\mathbb{R}^2$ already suffice.

## Solution

No (tidak).

**Counterexample.** In $\mathbb{R}^2$ take
$$S = \left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \end{bmatrix} \right\}.$$
The two vectors are linearly independent (they are not scalar multiples of each other), but their inner product is
$$\left\langle \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \end{bmatrix} \right\rangle = 1 \cdot 1 + 0 \cdot 1 = 1 \ne 0,$$
so $S$ is not orthogonal.

What is true is the converse: every orthogonal set of nonzero vectors is linearly independent. A linearly independent set can always be turned into an orthogonal (indeed orthonormal) basis by the Gram-Schmidt process, but it need not be orthogonal to begin with.
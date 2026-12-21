---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 83
question_label: "4.6 Exercise 18"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q83.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the subspace of $\mathbb{R}^4$ that is spanned by the vectors
$$\mathbf{v}_1 = (1, 1, 1, 1), \quad \mathbf{v}_2 = (2, 2, 2, 0), \quad \mathbf{v}_3 = (0, 0, 0, 3), \quad \mathbf{v}_4 = (3, 3, 3, 4).$$

## Hint

Every vector has its first three components equal, so the subspace is at most two-dimensional. Express $\mathbf{v}_3$ and $\mathbf{v}_4$ in terms of $\mathbf{v}_1$ and $\mathbf{v}_2$.

## Solution

Every vector in the span has the form $(t, t, t, s)$, so the subspace is at most two-dimensional. Now
$$\mathbf{v}_3 = 3\mathbf{v}_1 - \tfrac{3}{2}\mathbf{v}_2 \qquad \text{and} \qquad \mathbf{v}_4 = 4\mathbf{v}_1 - \tfrac{1}{2}\mathbf{v}_2,$$
so $\mathbf{v}_1$ and $\mathbf{v}_2$ span the subspace. They are linearly independent (their fourth components force the second coefficient to vanish, then the first), so a basis is
$$\{\mathbf{v}_1, \mathbf{v}_2\} = \{(1, 1, 1, 1), (2, 2, 2, 0)\}.$$

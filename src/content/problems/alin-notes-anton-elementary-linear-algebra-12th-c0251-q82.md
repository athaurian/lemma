---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 82
question_label: "4.6 Exercise 17"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q82.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the subspace of $\mathbb{R}^3$ that is spanned by the vectors
$$\mathbf{v}_1 = (1, 0, 0), \quad \mathbf{v}_2 = (1, 0, 1), \quad \mathbf{v}_3 = (2, 0, 1), \quad \mathbf{v}_4 = (0, 0, -1).$$

## Hint

All four vectors have zero second component. Look at the first and third components.

## Solution

Every vector has the form $(a, 0, c)$, so the subspace lies in the $xz$-plane and is at most two-dimensional. Since
$$\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2 \qquad \text{and} \qquad \mathbf{v}_4 = \mathbf{v}_1 - \mathbf{v}_2,$$
the vectors $\mathbf{v}_1$ and $\mathbf{v}_2$ span the subspace. They are linearly independent (their $z$-components differ), so a basis is
$$\{\mathbf{v}_1, \mathbf{v}_2\} = \{(1, 0, 0), (1, 0, 1)\}.$$

---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 99
question_label: "8.1 Exercise 35"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q99.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 472 / book p. 458)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$ be vectors in a vector space $V$, and let $T : V \to \mathbb{R}^{3}$ be a linear transformation for which
$$T(\mathbf{v}_1) = (1,-1,2), \quad T(\mathbf{v}_2) = (0,3,2), \quad T(\mathbf{v}_3) = (-3,1,2).$$
Find $T(2\mathbf{v}_1 - 3\mathbf{v}_2 + 4\mathbf{v}_3)$.

## Hint

Use linearity: $T(2\mathbf{v}_1 - 3\mathbf{v}_2 + 4\mathbf{v}_3) = 2T(\mathbf{v}_1) - 3T(\mathbf{v}_2) + 4T(\mathbf{v}_3)$.

## Solution

$$T(2\mathbf{v}_1 - 3\mathbf{v}_2 + 4\mathbf{v}_3) = 2(1,-1,2) - 3(0,3,2) + 4(-3,1,2) = (2,-2,4) + (0,-9,-6) + (-12,4,8) = (-10,-7,6).$$

---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 101
question_label: "8.1 Exercise 37"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 472 / book p. 458)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n\}$ be a basis for a vector space $V$, and let $T : V \to V$ be a linear operator. Prove that if
$$T(\mathbf{v}_1) = \mathbf{v}_1, \quad T(\mathbf{v}_2) = \mathbf{v}_2, \quad \ldots, \quad T(\mathbf{v}_n) = \mathbf{v}_n$$
then $T$ is the identity transformation on $V$.

## Hint

Compare $T(\mathbf{v})$ with $\mathbf{v}$ on a general linear combination.

## Solution

For $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$, linearity gives
$$T(\mathbf{v}) = c_1T(\mathbf{v}_1) + \cdots + c_nT(\mathbf{v}_n) = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n = \mathbf{v}.$$
Since $\mathbf{v}$ was arbitrary, $T$ is the identity transformation.

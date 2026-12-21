---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 100
question_label: "8.1 Exercise 36"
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

Working with Proofs. Let $\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n\}$ be a basis for a vector space $V$, and let $T : V \to W$ be a linear transformation. Prove that if
$$T(\mathbf{v}_1) = T(\mathbf{v}_2) = \cdots = T(\mathbf{v}_n) = 0$$
then $T$ is the zero transformation.

## Hint

Every vector is a linear combination of the basis vectors.

## Solution

Let $\mathbf{v} \in V$ and write $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$. By linearity,
$$T(\mathbf{v}) = c_1T(\mathbf{v}_1) + \cdots + c_nT(\mathbf{v}_n) = c_1\cdot 0 + \cdots + c_n\cdot 0 = 0.$$
Since $\mathbf{v}$ was arbitrary, $T$ is the zero transformation.

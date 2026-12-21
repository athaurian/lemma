---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q201"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 201
question_label: "6.3 Exercise 51"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove part (a) of Theorem 6.3.6: if $W$ is a finite-dimensional inner product space, then every orthogonal set of nonzero vectors in $W$ can be enlarged to an orthogonal basis for $W$.

## Hint

An orthogonal set of nonzero vectors is linearly independent, so it can be extended to a basis and then orthogonalized without changing the first vectors.

## Solution

Let $S = \{v_1, \ldots, v_s\}$ be an orthogonal set of nonzero vectors in $W$. By Theorem 6.3.1, $S$ is linearly independent, so by Theorem 4.6.5 it can be extended to a basis

$$S' = \{v_1, \ldots, v_s, v_{s+1}, \ldots, v_k\}$$

of $W$. Apply the Gram–Schmidt process to $S'$. At each of the first $s$ steps the vector is already orthogonal to those before it, so the process leaves $v_1, \ldots, v_s$ unchanged. The result is an orthogonal set of nonzero vectors with $k = \dim W$ elements, hence an orthogonal basis for $W$ that contains $S$.

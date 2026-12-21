---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 149
question_label: "8.2 Exercise 45"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Prove: If $T : V \to W$ is a one-to-one linear transformation, then $T^{-1} : R(T) \to V$ is a one-to-one linear transformation.

## Hint

Apply $T$ to both sides of $T^{-1}(\mathbf{w}_1) = T^{-1}(\mathbf{w}_2)$.

## Solution

**One-to-one.** If $T^{-1}(\mathbf{w}_1) = T^{-1}(\mathbf{w}_2)$, applying $T$ gives
$$\mathbf{w}_1 = T(T^{-1}(\mathbf{w}_1)) = T(T^{-1}(\mathbf{w}_2)) = \mathbf{w}_2.$$

**Linear.** Let $\mathbf{w}_1, \mathbf{w}_2 \in R(T)$ and let $k$ be a scalar. Write $\mathbf{w}_i = T(\mathbf{v}_i)$ with $\mathbf{v}_i = T^{-1}(\mathbf{w}_i)$. Then, using the linearity of $T$,
$$T^{-1}(\mathbf{w}_1+\mathbf{w}_2) = T^{-1}(T(\mathbf{v}_1)+T(\mathbf{v}_2)) = T^{-1}(T(\mathbf{v}_1+\mathbf{v}_2)) = \mathbf{v}_1+\mathbf{v}_2 = T^{-1}(\mathbf{w}_1)+T^{-1}(\mathbf{w}_2),$$
$$T^{-1}(k\mathbf{w}_1) = T^{-1}(kT(\mathbf{v}_1)) = T^{-1}(T(k\mathbf{v}_1)) = k\mathbf{v}_1 = kT^{-1}(\mathbf{w}_1).$$
So $T^{-1}$ is linear and one-to-one.

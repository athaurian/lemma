---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 102
question_label: "8.1 Exercise 38"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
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

Prove: If $\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n\}$ is a basis for a vector space $V$ and $\mathbf{w}_1, \mathbf{w}_2, \ldots, \mathbf{w}_n$ are vectors in a vector space $W$, not necessarily distinct, then there exists a linear transformation $T$ that maps $V$ into $W$ such that
$$T(\mathbf{v}_1) = \mathbf{w}_1, \quad T(\mathbf{v}_2) = \mathbf{w}_2, \quad \ldots, \quad T(\mathbf{v}_n) = \mathbf{w}_n.$$

## Hint

Define $T$ on a linear combination by replacing each basis vector with its prescribed image, and check that the definition is well posed.

## Solution

Every $\mathbf{v} \in V$ has a unique representation $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$. Define
$$T(\mathbf{v}) = c_1\mathbf{w}_1 + \cdots + c_n\mathbf{w}_n.$$
This is well defined because the coefficients are unique. Taking $\mathbf{v} = \mathbf{v}_j$ gives $T(\mathbf{v}_j) = \mathbf{w}_j$. 

$T$ is linear: if $\mathbf{v} = \sum c_i\mathbf{v}_i$ and $\mathbf{u} = \sum d_i\mathbf{v}_i$, then $\mathbf{u}+\mathbf{v} = \sum (c_i+d_i)\mathbf{v}_i$ and $k\mathbf{v} = \sum (kc_i)\mathbf{v}_i$, so
$$T(\mathbf{u}+\mathbf{v}) = \sum (c_i+d_i)\mathbf{w}_i = \sum c_i\mathbf{w}_i + \sum d_i\mathbf{w}_i = T(\mathbf{u})+T(\mathbf{v}),$$
$$T(k\mathbf{v}) = \sum (kc_i)\mathbf{w}_i = k\sum c_i\mathbf{w}_i = kT(\mathbf{v}).$$

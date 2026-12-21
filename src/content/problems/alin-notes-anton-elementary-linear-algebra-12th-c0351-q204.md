---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q204"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 204
question_label: "6.3 Exercise 54"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed statement QQ^T = I_m is false for m > n; the solution notes the correct identity Q^TQ = I_n."
---

## Problem

Show that matrix $Q$ given in Example 10 satisfies the equation $QQ^T = I_3$, and prove that every $m \times n$ matrix $Q$ with orthonormal column vectors has the property $QQ^T = I_m$.

## Hint

The $(i,j)$ entry of $QQ^T$ is the dot product of the $i$-th and $j$-th rows of $Q$, while the $(i,j)$ entry of $Q^TQ$ is the dot product of the $i$-th and $j$-th columns.

## Solution

In Example 10 the matrix $Q$ is square with orthonormal columns, hence orthogonal, and $QQ^T = I_3$ follows from $Q^TQ = I_3$ by multiplying on both sides by $Q^T = Q^{-1}$.

For a general $m \times n$ matrix with orthonormal columns, the identity that follows directly from the hypothesis is

$$(Q^TQ)_{ij} = q_i\cdot q_j = \delta_{ij}, \quad \text{so } Q^TQ = I_n.$$

The product $QQ^T$ is an $m \times m$ matrix of rank at most $n$. When $m > n$ it cannot equal $I_m$, since $I_m$ has rank $m$. For example, $Q = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ has orthonormal columns but $QQ^T = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} \neq I_2$. In general $QQ^T$ is the standard matrix of the orthogonal projection of $R^m$ onto $\operatorname{col}(Q)$, and $QQ^T = I_m$ holds precisely when the columns span $R^m$, that is, when $m = n$.

[Verification Note: the printed statement $QQ^T = I_m$ is correct only for square $Q$, while the general identity is $Q^TQ = I_n$.]

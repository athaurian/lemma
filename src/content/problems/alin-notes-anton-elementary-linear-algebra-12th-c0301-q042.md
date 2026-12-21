---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q042"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 42
question_label: "4.9 Exercise 42"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

42. Prove Theorem 4.9.7(b).

Theorem 4.9.7: If $A$ is an $m \times n$ matrix, then (a) the null space of $A$ and the row space of $A$ are orthogonal complements in $\mathbb{R}^n$, and (b) the null space of $A^T$ and the column space of $A$ are orthogonal complements in $\mathbb{R}^m$.

## Hint

First show that vectors in the two spaces are orthogonal, then use dimensions. Note that $A\mathbf{x}$ is a linear combination of the columns of $A$.

## Solution

**Orthogonality.** Let $\mathbf{y} \in \operatorname{null}(A^T)$, so $A^T\mathbf{y} = \mathbf{0}$, and let $\mathbf{c}$ be any vector in the column space of $A$. Write $\mathbf{c} = A\mathbf{x}$ for some $\mathbf{x} \in \mathbb{R}^n$. Then
$$\mathbf{y} \cdot \mathbf{c} = \mathbf{y}^T A\mathbf{x} = (A^T\mathbf{y})^T\mathbf{x} = \mathbf{0}^T\mathbf{x} = 0.$$
So every vector of the null space of $A^T$ is orthogonal to every vector of the column space of $A$.

**Dimensions.** If $\operatorname{rank}(A) = r$, then $\dim(\text{column space of } A) = r$ and, by Formula (4) applied to $A^T$ (an $n \times m$ matrix), $\dim(\operatorname{null}(A^T)) = m - r$. Hence
$$\dim(\operatorname{null}(A^T)) + \dim(\text{column space of } A) = (m - r) + r = m.$$

**Conclusion.** We have shown that $\operatorname{null}(A^T)$ is a subspace of the orthogonal complement of the column space, and
$$\dim(\text{orthogonal complement of column space}) = m - r = \dim(\operatorname{null}(A^T)).$$
A subspace contained in another subspace of the same finite dimension must be equal to it, so $\operatorname{null}(A^T)$ equals the orthogonal complement of the column space. That is, the null space of $A^T$ and the column space of $A$ are orthogonal complements in $\mathbb{R}^m$.

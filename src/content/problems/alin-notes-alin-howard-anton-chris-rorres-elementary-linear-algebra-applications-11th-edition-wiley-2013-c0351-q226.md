---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q226"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 56
question_label: "TF"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 392 / book p. 378)"
rubric_files: []
has_diagram: false
---

## Problem

True-False Exercises

TF. In parts (a)-(f) determine whether the statement is true or false, and justify your answer.

(a) Every linearly independent set of vectors in an inner product space is orthogonal.

(b) Every orthogonal set of vectors in an inner product space is linearly independent.

(c) Every nontrivial subspace of $R^{3}$ has an orthonormal basis with respect to the Euclidean inner product.

(d) Every nonzero finite-dimensional inner product space has an orthonormal basis.

(e) $\operatorname{proj}_{W}\mathbf{x}$ is orthogonal to every vector of $W$.

(f) If $A$ is an $n \times n$ matrix with a nonzero determinant, then $A$ has a $QR$-decomposition.

## Hint

For the false statements, look for small counterexamples in $R^{2}$ or $R^{3}$. For the true statements, cite the Gram-Schmidt theorem (Theorem 6.3.5), the extension theorem (Theorem 6.3.6), or the $QR$-decomposition theorem (Theorem 6.3.7).

## Solution

(a) False. The set $\{(1, 0), (1, 1)\}$ in $R^{2}$ is linearly independent, but $(1, 0) \cdot (1, 1) = 1 \neq 0$, so it is not orthogonal.

(b) False. The set $\{(1, 0), (0, 0)\}$ in $R^{2}$ is orthogonal by Definition 1, yet it is linearly dependent. Theorem 6.3.1 guarantees linear independence only for orthogonal sets of nonzero vectors.

(c) True. A nontrivial subspace $W$ of $R^{3}$ has a basis, and applying the Gram-Schmidt process (Theorem 6.3.5) to that basis produces an orthonormal basis of $W$ with respect to the Euclidean inner product.

(d) True. This is exactly Theorem 6.3.5.

(e) False. $\operatorname{proj}_{W}\mathbf{x}$ lies in $W$, so it is orthogonal to $W^{\perp}$, not to $W$. For instance, if $W$ is the $x$-axis in $R^{2}$ and $\mathbf{x} = (1, 0)$, then $\operatorname{proj}_{W}\mathbf{x} = (1, 0)$, and $(1, 0) \cdot (1, 0) = 1 \neq 0$.

(f) True. If $\det A \neq 0$, the columns of $A$ are linearly independent, so Theorem 6.3.7 gives $A = QR$ with $Q$ having orthonormal columns and $R$ invertible upper triangular.

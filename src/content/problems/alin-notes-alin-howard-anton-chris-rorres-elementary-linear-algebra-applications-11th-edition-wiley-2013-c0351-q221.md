---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q221"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 51
question_label: "51"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 392 / book p. 378)"
rubric_files: []
has_diagram: false
---

## Problem

Prove part (a) of Theorem 6.3.6.

## Hint

Theorem 6.3.6(a) says that every orthogonal set of nonzero vectors in a finite-dimensional inner product space $W$ can be enlarged to an orthogonal basis for $W$. Enlarge to an ordinary basis first, then run Gram-Schmidt.

## Solution

Theorem 6.3.6(a): if $W$ is a finite-dimensional inner product space, then every orthogonal set of nonzero vectors in $W$ can be enlarged to an orthogonal basis for $W$.

Proof. Let $S = \{\mathbf{v}_{1}, \dots, \mathbf{v}_{s}\}$ be an orthogonal set of nonzero vectors in $W$. By Theorem 6.3.1, $S$ is linearly independent. By Theorem 4.5.5(b), $S$ can be enlarged to a basis
$$\{\mathbf{v}_{1}, \dots, \mathbf{v}_{s}, \mathbf{w}_{s+1}, \dots, \mathbf{w}_{k}\}$$
for $W$.

Apply the Gram-Schmidt process to this basis in the given order, producing an orthogonal basis $\{\mathbf{v}'_{1}, \dots, \mathbf{v}'_{k}\}$ of $W$. The first $s$ vectors are unchanged, that is $\mathbf{v}'_{i} = \mathbf{v}_{i}$ for $i \le s$: each $\mathbf{v}_{i}$ is already orthogonal to $\mathbf{v}_{1}, \dots, \mathbf{v}_{i-1}$, so its projection on their span is zero. Therefore
$$\{\mathbf{v}_{1}, \dots, \mathbf{v}_{s}, \mathbf{v}'_{s+1}, \dots, \mathbf{v}'_{k}\}$$
is an orthogonal basis for $W$ containing $S$, which proves the theorem. $\square$

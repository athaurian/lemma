---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q225"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 55
question_label: "55"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 392 / book p. 378)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Prove that if $W$ is a subspace of a finite-dimensional vector space $V$, then the mapping $T: V \to W$ defined by $T(\mathbf{v}) = \operatorname{proj}_{W}\mathbf{v}$ is a linear transformation.

(b) What are the range and kernel of the transformation in part (a)?

## Hint

Choose an orthonormal basis of $W$ and write $T(\mathbf{v})$ as a sum of inner products against that basis. For (b), use that $T$ fixes vectors of $W$ and kills exactly the vectors orthogonal to $W$.

## Solution

(a) By Theorem 6.3.5, $W$ has an orthonormal basis $\{\mathbf{q}_{1}, \dots, \mathbf{q}_{r}\}$. By Theorem 6.3.4(b),
$$T(\mathbf{v}) = \operatorname{proj}_{W}\mathbf{v} = \sum_{i=1}^{r}\langle\mathbf{v}, \mathbf{q}_{i}\rangle\mathbf{q}_{i}.$$
For vectors $\mathbf{v}, \mathbf{w} \in V$ and scalars $c, d$,
$$T(c\mathbf{v} + d\mathbf{w}) = \sum_{i=1}^{r}\langle c\mathbf{v} + d\mathbf{w}, \mathbf{q}_{i}\rangle\mathbf{q}_{i} = c\sum_{i=1}^{r}\langle\mathbf{v}, \mathbf{q}_{i}\rangle\mathbf{q}_{i} + d\sum_{i=1}^{r}\langle\mathbf{w}, \mathbf{q}_{i}\rangle\mathbf{q}_{i} = cT(\mathbf{v}) + dT(\mathbf{w}),$$
where the middle step uses the linearity of the inner product in its first argument. Hence $T$ is a linear transformation, and $T(\mathbf{0}) = \mathbf{0}$.

(b) Range: every $T(\mathbf{v})$ lies in $W$, and for $\mathbf{w} \in W$ we have $\operatorname{proj}_{W}\mathbf{w} = \mathbf{w}$, so the range is exactly $W$.

Kernel: $T(\mathbf{v}) = \mathbf{0}$ if and only if $\langle\mathbf{v}, \mathbf{q}_{i}\rangle = 0$ for all $i$, that is, if and only if $\mathbf{v}$ is orthogonal to every vector of $W$. Hence the kernel is $W^{\perp}$.

As a consistency check, $\dim W + \dim W^{\perp} = \dim V$, matching the rank-nullity theorem for $T$.

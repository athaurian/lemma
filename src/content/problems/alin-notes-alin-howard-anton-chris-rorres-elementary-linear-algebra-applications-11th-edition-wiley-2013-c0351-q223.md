---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q223"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 53
question_label: "53"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 392 / book p. 378)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the diagonal entries of $R$ in Formula (16) are nonzero.

## Hint

Formula (16) gives the diagonal entry $r_{jj} = \langle\mathbf{u}_{j}, \mathbf{q}_{j}\rangle$. Relate it to the $j$th Gram-Schmidt vector $\mathbf{v}_{j}$, whose norm is nonzero.

## Solution

In the $QR$-decomposition obtained from the Gram-Schmidt process, the columns of $A$ are $\mathbf{u}_{1}, \dots, \mathbf{u}_{n}$ and the columns of $Q$ are the orthonormal vectors $\mathbf{q}_{1}, \dots, \mathbf{q}_{n}$ produced from them. Formula (16) gives
$$r_{jj} = \langle\mathbf{u}_{j}, \mathbf{q}_{j}\rangle.$$

Let $\mathbf{v}_{j}$ be the $j$th Gram-Schmidt vector, so $\mathbf{q}_{j} = \mathbf{v}_{j}/\|\mathbf{v}_{j}\|$ and $\mathbf{u}_{j} = \mathbf{v}_{j} + \operatorname{proj}_{W_{j-1}}\mathbf{u}_{j}$, where $W_{j-1} = \operatorname{span}\{\mathbf{q}_{1}, \dots, \mathbf{q}_{j-1}\}$. Since $\operatorname{proj}_{W_{j-1}}\mathbf{u}_{j}$ lies in $W_{j-1}$ and $\mathbf{q}_{j}$ is orthogonal to $W_{j-1}$,
$$r_{jj} = \langle\mathbf{v}_{j}, \mathbf{q}_{j}\rangle + \langle\operatorname{proj}_{W_{j-1}}\mathbf{u}_{j}, \mathbf{q}_{j}\rangle = \langle\mathbf{v}_{j}, \mathbf{q}_{j}\rangle = \|\mathbf{v}_{j}\|.$$
The Gram-Schmidt process on the linearly independent columns of $A$ produces $\mathbf{v}_{j} \neq \mathbf{0}$ (the argument of Exercise 52 generalizes: $\mathbf{v}_{j} = \mathbf{0}$ would make $\mathbf{u}_{j}$ a combination of the preceding columns). Hence $r_{jj} = \|\mathbf{v}_{j}\| \neq 0$. $\square$

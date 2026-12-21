---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

26. Prove that an inner product space isomorphism maps orthonormal sets into orthonormal sets.

## Hint

Use the two defining properties of orthonormality, unit length and pairwise orthogonality, together with preservation of inner products.

## Solution

Let $T : V \to W$ be an inner product space isomorphism and let $\{v_1, \ldots, v_k\}$ be an orthonormal set in $V$, so that
$$\langle v_i, v_j \rangle = \begin{cases} 1 & i = j \\ 0 & i \ne j \end{cases}$$
Because $T$ preserves inner products,
$$\langle T(v_i), T(v_j) \rangle_W = \langle v_i, v_j \rangle_V = \begin{cases} 1 & i = j \\ 0 & i \ne j \end{cases}$$
Hence each $T(v_i)$ has length $\|T(v_i)\| = 1$, and the images are pairwise orthogonal. So $\{T(v_1), \ldots, T(v_k)\}$ is orthonormal in $W$.

Note also that the images are distinct, since $T(v_i) = T(v_j)$ with $i \ne j$ would contradict the pairwise orthogonality (or the injectivity of $T$).

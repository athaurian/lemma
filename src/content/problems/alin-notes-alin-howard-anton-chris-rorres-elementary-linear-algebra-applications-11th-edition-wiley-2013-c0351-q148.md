---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

38. Let $V$ be an inner product space. Show that if $w$ is orthogonal to both $u_1$ and $u_2$, then it is orthogonal to $k_1u_1 + k_2u_2$ for all scalars $k_1$ and $k_2$. Interpret this result geometrically in the case where $V$ is $R^3$ with the Euclidean inner product.

## Hint

Use additivity and homogeneity of the inner product in its second argument. Geometrically, think of the plane spanned by $u_1$ and $u_2$.

## Solution

By the additivity and homogeneity of the inner product,
$$\langle w, k_1u_1 + k_2u_2\rangle = k_1\langle w, u_1\rangle + k_2\langle w, u_2\rangle = k_1\cdot 0 + k_2\cdot 0 = 0.$$
Hence $w$ is orthogonal to every linear combination of $u_1$ and $u_2$.

Geometrically, in $R^3$ with the Euclidean inner product, the set of all linear combinations $k_1u_1 + k_2u_2$ is the plane through the origin spanned by $u_1$ and $u_2$ (or a line, if $u_1$ and $u_2$ are dependent). The result says that a vector orthogonal to two vectors is orthogonal to the whole plane they span, that is, $w$ is a normal vector to that plane.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 495 / book p. 481)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source diagram is vector line art with no TikZ source, so it is a monochrome raster crop of the original page."
---

## Problem

20. Let $V$ be a four-dimensional vector space with basis $B$, let $W$ be a seven-dimensional vector space with basis $B'$, and let $T : V \to W$ be a linear transformation. Identify the four vector spaces that contain the vectors at the corners of the accompanying diagram.

![Commutative diagram with corners x, T(x), [x]_B and [T(x)]_{B'}](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q186-fig1-fallback.png)

## Hint

Follow the arrows of the diagram: the direct computation arrow stays inside the spaces of $x$ and $T(x)$, while the coordinate arrows land in spaces of $n$-tuples whose size is the dimension of the corresponding basis.

## Solution

The diagram has four corners. The top row holds the vectors $x$ and $T(x)$, with $x \in V$ and $T(x) \in W$ (arrow (1), direct computation). The bottom row holds the coordinate vectors $[x]_B$ and $[T(x)]_{B'}$ (arrows (3) and (4)), and since $B$ has four vectors and $B'$ has seven vectors,
$$[x]_B \in \mathbb{R}^4, \qquad [T(x)]_{B'} \in \mathbb{R}^7.$$
The arrow (2) from $[x]_B$ to $[T(x)]_{B'}$ is multiplication by the matrix $[T]_{B',B}$, which is a $7 \times 4$ matrix. On the left the corners are the domain $V$ and its coordinate space $\mathbb{R}^4$. On the right they are the codomain $W$ and its coordinate space $\mathbb{R}^7$.

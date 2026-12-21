---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Prove that if $\mathbf{v}$ is a fixed vector in a real inner product space $V$, then the mapping $T : V \to R$ defined by $T(\mathbf{x}) = \langle \mathbf{x}, \mathbf{v} \rangle$ is a linear transformation.

(b) Let $V = R^3$ have the Euclidean inner product, and let $\mathbf{v} = (1, 0, 2)$. Compute $T(1, 1, 1)$.

(c) Let $V = P_2$ have the standard inner product, and let $\mathbf{v} = 1 + x$. Compute $T(x + x^2)$.

(d) Let $V = P_2$ have the evaluation inner product at the points $x_0 = 1$, $x_1 = 0$, $x_2 = -1$, and let $\mathbf{v} = 1 + x$. Compute $T(x + x^2)$.

## Hint

For (a) use additivity and homogeneity of the inner product in its first argument. For (b)–(d) compute the appropriate inner product of the two vectors.

## Solution

(a) For $\mathbf{x}, \mathbf{y} \in V$ and a scalar $k$,
$$T(\mathbf{x} + \mathbf{y}) = \langle \mathbf{x} + \mathbf{y}, \mathbf{v} \rangle = \langle \mathbf{x}, \mathbf{v} \rangle + \langle \mathbf{y}, \mathbf{v} \rangle = T(\mathbf{x}) + T(\mathbf{y}),$$
and
$$T(k\mathbf{x}) = \langle k\mathbf{x}, \mathbf{v} \rangle = k\langle \mathbf{x}, \mathbf{v} \rangle = kT(\mathbf{x}).$$
So $T$ is a linear transformation.

(b) $T(1, 1, 1) = (1, 1, 1) \cdot (1, 0, 2) = 1 \cdot 1 + 1 \cdot 0 + 1 \cdot 2 = 3$.

(c) The standard inner product on $P_2$ is the dot product of coefficient vectors. Since $x + x^2 = 0 + 1x + 1x^2$ and $1 + x = 1 + 1x + 0x^2$,
$$T(x + x^2) = 0 \cdot 1 + 1 \cdot 1 + 1 \cdot 0 = 1.$$

(d) The evaluation inner product at $x_0 = 1$, $x_1 = 0$, $x_2 = -1$ is
$$\langle \mathbf{p}, \mathbf{q} \rangle = \mathbf{p}(1)\mathbf{q}(1) + \mathbf{p}(0)\mathbf{q}(0) + \mathbf{p}(-1)\mathbf{q}(-1).$$
For $\mathbf{p} = x + x^2$ the values are $2, 0, 0$, and for $\mathbf{v} = 1 + x$ the values are $2, 1, 0$. Hence
$$T(x + x^2) = 2 \cdot 2 + 0 \cdot 1 + 0 \cdot 0 = 4.$$

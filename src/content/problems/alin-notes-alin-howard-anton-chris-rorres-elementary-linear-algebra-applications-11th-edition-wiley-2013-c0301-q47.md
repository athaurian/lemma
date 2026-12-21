---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
---

## Problem

A vector space $V$ is said to be the direct sum of its subspaces $U$ and $W$, written $V = U \oplus W$, if every vector in $V$ can be expressed in exactly one way as $\mathbf{v} = \mathbf{u} + \mathbf{w}$, where $\mathbf{u}$ is a vector in $U$ and $\mathbf{w}$ is a vector in $W$.

(a) Prove that $V = U \oplus W$ if and only if every vector in $V$ is the sum of some vector in $U$ and some vector in $W$ and $U \cap W = \{\mathbf{0}\}$.

(b) Let $U$ be the $xy$-plane and $W$ the $z$-axis in $\mathbb{R}^3$. Is it true that $\mathbb{R}^3 = U \oplus W$? Explain.

(c) Let $U$ be the $xy$-plane and $W$ the $yz$-plane in $\mathbb{R}^3$. Can every vector in $\mathbb{R}^3$ be expressed as the sum of a vector in $U$ and a vector in $W$? Is it true that $\mathbb{R}^3 = U \oplus W$? Explain.

## Hint

For (a), one direction is the definition. For the other, compare two representations of the same vector and use the intersection. For (b) and (c), look at the intersection of the two planes.

## Solution

(a) ($\Rightarrow$) Suppose $V = U \oplus W$. By definition every $\mathbf{v} \in V$ has a representation $\mathbf{v} = \mathbf{u} + \mathbf{w}$ with $\mathbf{u} \in U$ and $\mathbf{w} \in W$. If $\mathbf{z} \in U \cap W$, then

$$\mathbf{z} = \mathbf{z} + \mathbf{0} = \mathbf{0} + \mathbf{z}$$

are two representations of $\mathbf{z}$, so by uniqueness $\mathbf{z} = \mathbf{0}$. Hence $U \cap W = \{\mathbf{0}\}$.

($\Leftarrow$) Suppose every vector is such a sum and $U \cap W = \{\mathbf{0}\}$. If

$$\mathbf{v} = \mathbf{u}_1 + \mathbf{w}_1 = \mathbf{u}_2 + \mathbf{w}_2,$$

then $\mathbf{u}_1 - \mathbf{u}_2 = \mathbf{w}_2 - \mathbf{w}_1$ lies in $U \cap W$, so it is $\mathbf{0}$. Hence $\mathbf{u}_1 = \mathbf{u}_2$ and $\mathbf{w}_1 = \mathbf{w}_2$, and the representation is unique. Therefore $V = U \oplus W$.

(b) Yes. Every $(x, y, z) \in \mathbb{R}^3$ can be written as

$$(x, y, z) = (x, y, 0) + (0, 0, z),$$

with $(x, y, 0)$ in the $xy$-plane and $(0, 0, z)$ on the $z$-axis, and the intersection of the $xy$-plane with the $z$-axis is $\{(0,0,0)\}$. By part (a), $\mathbb{R}^3 = U \oplus W$.

(c) Yes, every vector is such a sum: for instance

$$(x, y, z) = (x, y, 0) + (0, 0, z),$$

where $(x, y, 0) \in U$ and $(0, 0, z) \in W$. But $\mathbb{R}^3$ is not the direct sum $U \oplus W$, because

$$U \cap W = \{(0, y, 0) : y \in \mathbb{R}\},$$

the $y$-axis, which is not $\{\mathbf{0}\}$. Representations are not unique: for example

$$(1, 1, 0) = (1, 1, 0) + (0, 0, 0) = (1, 0, 0) + (0, 1, 0)$$

are two different ways to write the same vector with one summand in $U$ and one in $W$.

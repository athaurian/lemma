---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let $V$ and $W$ be vector spaces, let $T, T_1$, and $T_2$ be linear transformations from $V$ to $W$, and let $k$ be a scalar. Define new transformations, $T_1 + T_2$ and $kT$, by the formulas

$$(T_1 + T_2)(x) = T_1(x) + T_2(x)$$
$$(kT)(x) = k(T(x))$$

(a) Show that $(T_1 + T_2) : V \to W$ and $kT : V \to W$ are both linear transformations.

(b) Show that the set of all linear transformations from $V$ to $W$ with the operations in part (a) is a vector space.

## Hint

Check the two linearity identities for the new transformations, then verify the vector space axioms pointwise, using $0$ for the zero transformation and $-T$ for the additive inverse.

## Solution

(a) For $x, y \in V$ and a scalar $c$:

$$(T_1 + T_2)(x + y) = T_1(x + y) + T_2(x + y) = T_1(x) + T_1(y) + T_2(x) + T_2(y) = (T_1 + T_2)(x) + (T_1 + T_2)(y),$$

and similarly $(T_1 + T_2)(cx) = c(T_1 + T_2)(x)$. For $kT$:

$$(kT)(x + y) = k(T(x + y)) = k(T(x) + T(y)) = (kT)(x) + (kT)(y), \qquad (kT)(cx) = k(cT(x)) = c(kT)(x).$$

Both are linear.

(b) The set of all linear transformations $V \to W$ is closed under addition and scalar multiplication by part (a). The eight vector space axioms hold pointwise, because they hold for vectors in $W$: for example,

$$(T_1 + T_2)(x) = T_1(x) + T_2(x) = T_2(x) + T_1(x) = (T_2 + T_1)(x),$$

so addition is commutative. The zero transformation $Z(x) = 0$ is the additive identity, and $(-T)(x) = -T(x)$ is the additive inverse of $T$. Associativity, distributivity, and the scalar axioms follow the same way from the corresponding properties in $W$. Hence the set is a vector space.

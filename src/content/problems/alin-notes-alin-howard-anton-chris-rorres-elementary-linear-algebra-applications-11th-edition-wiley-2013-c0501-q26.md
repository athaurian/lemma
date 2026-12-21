---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Let $V$ and $W$ be vector spaces, let $T$, $T_1$, and $T_2$ be linear transformations from $V$ to $W$, and let $k$ be a scalar. Define new transformations $T_1 + T_2$ and $kT$ by the formulas
$$(T_1 + T_2)(\mathbf{x}) = T_1(\mathbf{x}) + T_2(\mathbf{x}), \qquad (kT)(\mathbf{x}) = k(T(\mathbf{x})).$$

(a) Show that $(T_1 + T_2) : V \to W$ and $kT : V \to W$ are both linear transformations.

(b) Show that the set of all linear transformations from $V$ to $W$ with the operations in part (a) is a vector space.

## Hint

Every check is inherited pointwise from the vector space axioms of $W$. For the zero element use the zero transformation $\mathbf{x} \mapsto \mathbf{0}$.

## Solution

(a) For vectors $\mathbf{x}, \mathbf{y} \in V$ and a scalar $c$,
$$(T_1 + T_2)(\mathbf{x} + \mathbf{y}) = T_1(\mathbf{x} + \mathbf{y}) + T_2(\mathbf{x} + \mathbf{y}) = T_1(\mathbf{x}) + T_1(\mathbf{y}) + T_2(\mathbf{x}) + T_2(\mathbf{y}) = (T_1 + T_2)(\mathbf{x}) + (T_1 + T_2)(\mathbf{y}),$$
$$(T_1 + T_2)(c\mathbf{x}) = T_1(c\mathbf{x}) + T_2(c\mathbf{x}) = cT_1(\mathbf{x}) + cT_2(\mathbf{x}) = c(T_1 + T_2)(\mathbf{x}).$$
So $T_1 + T_2$ is linear. Similarly,
$$(kT)(\mathbf{x} + \mathbf{y}) = kT(\mathbf{x} + \mathbf{y}) = k(T(\mathbf{x}) + T(\mathbf{y})) = (kT)(\mathbf{x}) + (kT)(\mathbf{y}),$$
$$(kT)(c\mathbf{x}) = kT(c\mathbf{x}) = kc\,T(\mathbf{x}) = c\,(kT)(\mathbf{x}),$$
so $kT$ is linear.

(b) Let $L(V, W)$ denote the set of all linear transformations from $V$ to $W$. Each axiom can be checked pointwise from the corresponding axiom in $W$:
- Closure under addition and scalar multiplication holds by part (a).
- Commutativity: $(T_1 + T_2)(\mathbf{x}) = T_1(\mathbf{x}) + T_2(\mathbf{x}) = T_2(\mathbf{x}) + T_1(\mathbf{x}) = (T_2 + T_1)(\mathbf{x})$.
- Associativity of addition is inherited from $W$.
- The zero transformation $\mathbf{0}(\mathbf{x}) = \mathbf{0}_W$ is linear and is the additive identity.
- The additive inverse of $T$ is $-T$, given by $(-T)(\mathbf{x}) = -T(\mathbf{x})$.
- Distributivity $k(T_1 + T_2) = kT_1 + kT_2$, $(k_1 + k_2)T = k_1T + k_2T$, and $(k_1k_2)T = k_1(k_2T)$ holds pointwise.
- $1 \cdot T = T$.

Hence $L(V, W)$ satisfies all vector space axioms.

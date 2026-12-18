---
id: "dm1-notes-mcs-mit-c0303-q039"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 39
question_label: "8.39"
points: null
language: "en"
topics:
  - "sets"
  - "predicate-logic"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 341 / book p. 333)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The axiom of choice says that if $s$ is a set whose members are nonempty sets that are pairwise disjoint—that is, no two sets in $s$ have an element in common—then there is a set $c$ consisting of exactly one element from each set in $s$.

In formal logic, we could describe $s$ with the formula,
$$\text{pairwise-disjoint}(s) := \forall x \in s: x \ne \emptyset \text{ AND } \forall x, y \in s: x \ne y \implies x \cap y = \emptyset.$$

Similarly we could describe $c$ with the formula
$$\text{choice-set}(c, s) := \forall x \in s: \exists! z: z \in c \cap x.$$

Here "$\exists! z$" is fairly standard notation for "there exists a unique $z$."

Now we can give the formal definition:

> Definition (Axiom of Choice).
> $$\forall s: \text{pairwise-disjoint}(s) \implies \exists c: \text{choice-set}(c, s).$$

The only issue here is that set theory is technically supposed to be expressed in terms of pure formulas in the language of sets, which means formula that uses only the membership relation $\in$ propositional connectives, the two quantifies $\forall$ and $\exists$, and variables ranging over all sets. Verify that the axiom of choice can be expressed as a pure formula, by explaining how to replace all impure subformulas above with equivalent pure formulas.

For example, the formula $x = y$ could be replaced with the pure formula $\forall z: z \in x \iff z \in y$.

## Hint

Replace $\ne$, $\emptyset$, $\cap$, and $\exists!$ by their definitions in terms of $\in$.

## Solution

The impure parts are the symbols $\ne$, $\emptyset$, $\cap$, and $\exists!$. Each has a pure replacement using only $\in$, connectives, and quantifiers.

- $x = y$ is $\forall z: (z \in x \iff z \in y)$, so $x \ne y$ is $\neg \forall z: (z \in x \iff z \in y)$.
- $x = \emptyset$ is $\neg \exists z: z \in x$, so $x \ne \emptyset$ is $\exists z: z \in x$.
- $z \in x \cap y$ is $z \in x \wedge z \in y$, so $x \cap y = \emptyset$ is $\neg \exists z: (z \in x \wedge z \in y)$.
- $\exists! z: Q(z)$ is $\exists z: \left( Q(z) \wedge \forall w: (Q(w) \implies w = z) \right)$.

Substituting these gives pure formulas. First,
$$\text{pairwise-disjoint}(s) := \forall x: \left( x \in s \implies \exists z: z \in x \right) \wedge \forall x, y: \left( x \in s \wedge y \in s \wedge \neg \forall z: (z \in x \iff z \in y) \implies \neg \exists z: (z \in x \wedge z \in y) \right).$$
Second,
$$\text{choice-set}(c, s) := \forall x: \Big( x \in s \implies \exists z: \big( z \in c \wedge z \in x \wedge \forall w: (w \in c \wedge w \in x \implies \forall q: (q \in w \iff q \in z)) \big) \Big).$$
The Axiom of Choice is the universal closure $\forall s: (\text{pairwise-disjoint}(s) \implies \exists c: \text{choice-set}(c, s))$ with these replacements. Every atomic subformula in the result has the form $u \in v$, so the result is a pure formula of set theory.

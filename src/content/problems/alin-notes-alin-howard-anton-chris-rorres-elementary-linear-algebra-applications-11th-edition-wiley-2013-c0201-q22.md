---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 191)"
rubric_files: []
has_diagram: false
---

## Problem

Below is a seven-step proof of part (b) of Theorem 4.1.1. Justify each step either by stating that it is true by hypothesis or by specifying which of the ten vector space axioms applies.

Hypothesis: Let $\mathbf{u}$ be any vector in a vector space $V$, let $\mathbf{0}$ be the zero vector in $V$, and let $k$ be a scalar.

Conclusion: Then $k\mathbf{0} = \mathbf{0}$.

Proof:

(1) $k\mathbf{0} + k\mathbf{u} = k(\mathbf{0} + \mathbf{u})$

(2) $\phantom{k\mathbf{0} + k\mathbf{u}} = k\mathbf{u}$

(3) Since $k\mathbf{u}$ is in $V$, $-k\mathbf{u}$ is in $V$.

(4) Therefore, $(k\mathbf{0} + k\mathbf{u}) + (-k\mathbf{u}) = k\mathbf{u} + (-k\mathbf{u})$.

(5) $k\mathbf{0} + (k\mathbf{u} + (-k\mathbf{u})) = k\mathbf{u} + (-k\mathbf{u})$

(6) $k\mathbf{0} + \mathbf{0} = \mathbf{0}$

(7) $k\mathbf{0} = \mathbf{0}$

## Hint

Match each line to one axiom: distributivity, additive identity, additive inverse, associativity.

## Solution

Justifications:

1. Axiom 8 (distributivity of scalar multiplication over vector addition), applied right to left: $k(\mathbf{0} + \mathbf{u}) = k\mathbf{0} + k\mathbf{u}$.
2. Axiom 4: $\mathbf{0} + \mathbf{u} = \mathbf{u}$, so the expression equals $k\mathbf{u}$.
3. Axiom 5: every vector $k\mathbf{u}$ has a negative $-k\mathbf{u}$ in $V$.
4. Add $-k\mathbf{u}$ to both sides of (2).
5. Axiom 3 (associativity of addition).
6. Axiom 5: $k\mathbf{u} + (-k\mathbf{u}) = \mathbf{0}$, and the right side is $\mathbf{0}$.
7. Axiom 4: $k\mathbf{0} + \mathbf{0} = k\mathbf{0}$.

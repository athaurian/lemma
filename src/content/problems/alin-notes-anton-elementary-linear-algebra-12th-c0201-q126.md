---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 126
question_label: "22"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 224)"
rubric_files: []
has_diagram: false
---

## Problem

The seven-step proof of part (b) of Theorem 4.1.1 follows. Justify each step either by stating that it is true by hypothesis or by specifying which of the ten vector space axioms applies.

Hypothesis: Let $\mathbf{u}$ be any vector in a vector space $V$, let $\mathbf{0}$ be the zero vector in $V$, and let $k$ be a scalar.

Conclusion: Then $k\mathbf{0} = \mathbf{0}$.

Proof:
$$
\begin{aligned}
(1)\quad k\mathbf{0} + k\mathbf{u} &= k(\mathbf{0} + \mathbf{u}) \\
(2)\quad &= k\mathbf{u} \\
(3)\quad &\text{Since } k\mathbf{u} \text{ is in } V, \ -k\mathbf{u} \text{ is in } V. \\
(4)\quad \text{Therefore, } (k\mathbf{0} + k\mathbf{u}) + (-k\mathbf{u}) &= k\mathbf{u} + (-k\mathbf{u}). \\
(5)\quad k\mathbf{0} + (k\mathbf{u} + (-k\mathbf{u})) &= k\mathbf{u} + (-k\mathbf{u}) \\
(6)\quad k\mathbf{0} + \mathbf{0} &= \mathbf{0} \\
(7)\quad k\mathbf{0} &= \mathbf{0}
\end{aligned}
$$

## Hint

Match each line with an axiom: distributivity (Axiom 7), the zero property (Axiom 4), closure (Axioms 5 and 6), associativity (Axiom 3), and the additive inverse law (Axiom 5).

## Solution

(1) Axiom 7 (distributivity), read right to left: $k(\mathbf{0} + \mathbf{u}) = k\mathbf{0} + k\mathbf{u}$.

(2) Axiom 4: $\mathbf{0} + \mathbf{u} = \mathbf{u}$.

(3) $k\mathbf{u}$ is in $V$ by Axiom 6 (closure under scalar multiplication), and its negative is in $V$ by Axiom 5.

(4) Adding the same vector $-k\mathbf{u}$ to both sides of an equality preserves it.

(5) Axiom 3 (associativity of addition).

(6) Axiom 5: $k\mathbf{u} + (-k\mathbf{u}) = \mathbf{0}$, so the line reads $k\mathbf{0} + \mathbf{0} = \mathbf{0}$.

(7) Axiom 4: $k\mathbf{0} + \mathbf{0} = k\mathbf{0}$.

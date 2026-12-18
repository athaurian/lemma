---
id: "dm1-notes-mcs-mit-c0303-q023"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 23
question_label: "8.23"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 335 / book p. 327)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) For each of the following sets, indicate whether it is finite, countably infinite, or uncountable.

- (i) The set of even integers greater than $10^{100}$.
- (ii) The set of "pure" complex numbers of the form $ri$ for nonzero real numbers $r$.
- (iii) The powerset of the integer interval $[10..10^{10}]$.
- (iv) The complex numbers $c$ such that $c$ is the root of a quadratic with integer coefficients, that is,
$$\exists m, n, p \in \mathbb{Z}, m \ne 0: mc^2 + nc + p = 0.$$

Let $U$ be an uncountable set, $C$ be a countably infinite subset of $U$, and $D$ be a countably infinite set.

- (v) $U \cup D$.
- (vi) $U \cap C$
- (vii) $U - D$

(b) Give an example of sets $A$ and $B$ such that
$$\mathbb{R} \mathrel{\text{strict}} A \mathrel{\text{strict}} B.$$

## Hint

For each set, compare it with a known countable or uncountable set, using bijections, subsets, and unions. For part (b), stack power sets.

## Solution

(a)

- (i) Countably infinite. The even integers greater than $10^{100}$ are exactly $\{2m : m > 10^{100}/2\}$, an infinite subset of $\mathbb{Z}$, and $\mathbb{Z}$ is countable.
- (ii) Uncountable. The map $r \mapsto ri$ is a bijection from $\mathbb{R} \setminus \{0\}$ to this set, and $\mathbb{R} \setminus \{0\}$ is uncountable.
- (iii) Finite. The integer interval $[10..10^{10}]$ has $10^{10} - 9$ elements, and the powerset of a finite set is finite.
- (iv) Countably infinite. Each quadratic $mc^2 + nc + p$ with $(m,n,p) \in \mathbb{Z}^3$, $m \ne 0$, has at most two complex roots. The set of triples is countable (a finite product of countable sets), so the set of roots is a countable union of finite sets, hence countable. It is infinite, since every integer is such a root.
- (v) Uncountable. $U \subseteq U \cup D$, and a set containing an uncountable subset is uncountable.
- (vi) Countably infinite. Since $C \subseteq U$, we have $U \cap C = C$, which is countably infinite by hypothesis.
- (vii) Uncountable. If $U - D$ were countable, then $U \subseteq (U - D) \cup D$ would be a union of two countable sets, hence countable, a contradiction.

(b) Take $A := \operatorname{pow}(\mathbb{R})$ and $B := \operatorname{pow}(A)$. By Cantor's Theorem 8.1.12,
$$\mathbb{R} \mathrel{\text{strict}} \operatorname{pow}(\mathbb{R}) = A \mathrel{\text{strict}} \operatorname{pow}(A) = B.$$

---
id: "dm1-notes-mcs-mit-c0303-q008"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 8
question_label: "8.8"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 326-327 / book pp. 318-319)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: lemma
    label: Lemma 8.1.7
    source: md_01/refs/mcs_mit.pdf
    page: 306
    excerpt: Lemma 8.1.7. Let A be a set and b … A. Then A is infinite iff A bij A [ fbg.
  - kind: problem
    label: Problem 8.18
    id: dm1-notes-mcs-mit-c0303-q018

---

## Problem

Let $A$ to be some infinite set. We know from Lemma 8.1.7 that
$$A \mathrel{\text{bij}} (A \cup \{b_0\}) \qquad \text{(Aub)}$$
for any element $b_0$. An easy induction implies that
$$A \mathrel{\text{bij}} (A \cup \{b_0, b_1, \ldots, b_n\}) \qquad \text{(Aubi)}$$
for any finite set $\{b_0, b_1, \ldots, b_n\}$.

Students sometimes assume that this implies that
$$A \mathrel{\text{bij}} (A \cup B), \qquad (8.8)$$
but it doesn't. For example, (AuB) is not true if $A$ is $\mathbb{N}$ and $B$ is the real numbers $\mathbb{R}$.[^9]

A collection $C$ of sets is called a chain when, given any two sets in $C$, one is a subset of the other. A predicate $P(C)$ is said to be finitely continuous if, whenever $\mathcal{F}$ is a chain of finite sets, and $P(F)$ is true for every $F \in \mathcal{F}$, then $P(\bigcup \mathcal{F})$ is true. Claiming that Aubi implies (AuB) amounts to claiming that the predicate $P_A(C)$ is finitely continuous, where
$$P_A(C) := A \mathrel{\text{bij}} (A \cup C).$$
But it isn't, as the example with $A = \mathbb{N}$ and $C = \mathbb{R}$ demonstrates.

Briefly explain which of the following predicates $P(C)$ is finitely continuous and which not.

1. $C$ is finite.
2. $C$ is uncountable.
3. $C = \emptyset$.
4. There is a minimum element $b \in C \cap \mathbb{N}$.
5. There is a minimum element $b \in C \cap \mathbb{Z}$.
6. $\pi/2 \in C$.
7. $\exists \varepsilon > 0\, \forall a, b \in C \cap \mathbb{R}: |a - b| > \varepsilon$.
8. $C \cup \mathbb{N}$ is finite.
9. $C \subseteq \mathbb{N}$.
10. $C \supseteq \mathbb{N}$.
11. $C$ is countable.

[^9]: It happens that (AuB) is true if $B$ is countable, (Problem 8.18), but this is not completely obvious and takes some proving.

## Hint

Most of these predicates are preserved by unions of chains for a structural reason. To refute continuity, build a nested chain of finite sets that each satisfy the predicate while the union does not.

## Solution

Take chains to be nonempty. A predicate is finitely continuous when every chain of finite sets satisfying it has a union satisfying it too.

| # | Predicate | Finitely continuous? | Reason |
| --- | --- | --- | --- |
| 1 | $C$ is finite | No | The chain $\{0\}, \{0,1\}, \{0,1,2\}, \ldots$ has finite members and union $\mathbb{N}$. |
| 2 | $C$ is uncountable | Yes, vacuously | No finite set is uncountable, so the premise never holds. |
| 3 | $C = \emptyset$ | Yes | Every member of the chain equals $\emptyset$, so the union is $\emptyset$. |
| 4 | minimum $b \in C \cap \mathbb{N}$ | Yes | A nonempty subset of $\mathbb{N}$ always has a minimum, so the predicate only says $C \cap \mathbb{N} \ne \emptyset$, and a union of members meeting $\mathbb{N}$ still meets $\mathbb{N}$. |
| 5 | minimum $b \in C \cap \mathbb{Z}$ | No | The chain $\{-1\}, \{-2,-1\}, \{-3,-2,-1\}, \ldots$ has minimum members, but the union of the negative integers has no minimum. |
| 6 | $\pi/2 \in C$ | Yes | If $\pi/2$ is in every member, it is in the union. |
| 7 | $\varepsilon$-separated $C \cap \mathbb{R}$ | See the note | As literally printed, $a = b$ forces $C \cap \mathbb{R} = \emptyset$, which is preserved by unions. Reading the intent as distinct $a, b$, the predicate is not continuous. |
| 8 | $C \cup \mathbb{N}$ is finite | Yes, vacuously | For finite $C$, the set $C \cup \mathbb{N}$ equals $\mathbb{N}$ and is infinite, so the premise never holds. |
| 9 | $C \subseteq \mathbb{N}$ | Yes | A union of subsets of $\mathbb{N}$ is a subset of $\mathbb{N}$. |
| 10 | $C \supseteq \mathbb{N}$ | Yes, vacuously | No finite set contains $\mathbb{N}$, so the premise never holds. |
| 11 | $C$ is countable | Yes | A chain of finite sets contains at most one set of each finite size, so the chain is countable and its union is countable. |

Notes on the table.

- Rows 2, 8, and 10 are continuous only because the premise is unsatisfiable. If the empty chain is admitted, then $P(\emptyset)$ must hold, and it fails for each of these three predicates ($\emptyset$ is countable, $\emptyset \cup \mathbb{N}$ is infinite, and $\emptyset \not\supseteq \mathbb{N}$), so under that convention they are not continuous.
- Row 4 depends on the well-ordering of $\mathbb{N}$, while row 5 fails because $\mathbb{Z}$ has no minimum.
- Row 7. As printed, the formula quantifies over all $a, b$ including $a = b$, which gives $|a - a| = 0 > \varepsilon$, impossible. Under that literal reading the predicate is equivalent to $C \cap \mathbb{R} = \emptyset$ and is continuous. If $a \ne b$ is intended, the chain $F_n = \{1/2^k : k \le n\}$ consists of separated finite sets, but its union accumulates at $0$, so no $\varepsilon$ works and the predicate is not continuous.
- Row 11 uses the fact that in a chain $F \subseteq G$ with $|F| = |G|$ implies $F = G$, so distinct members have distinct sizes.

---
id: "dm1-notes-mcs-mit-c0303-q036"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 36
question_label: "8.36"
points: null
language: "en"
topics:
  - "sets"
  - "predicate-logic"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 340 / book p. 332)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $P$ be any set predicate, and define $S_P$ as the collection of all sets satisfying $P$:
$$S_P := \{S \in \text{Sets} \mid P(S)\}.$$

(a) Give an example $P$ such that $S_P$ is not a set.

(b) Give an example $P$ such that $S_P$ is a set.

(c) Prove that if $S_P$ is a set, then $P(S_P)$ must be false.

## Hint

For (a), use Russell's predicate $S \notin S$. For (c), if $P(S_P)$ were true then $S_P$ would be a member of itself, which Foundation forbids.

## Solution

(a) Let $P(S)$ be $S \notin S$. Then $S_P$ is the collection $W = \{S \mid S \notin S\}$ of Russell's Paradox. If $W$ were a set, then $W \in W \iff W \notin W$, a contradiction. So $S_P$ is not a set.

(b) Let $P(S)$ be $S = \emptyset$. Then $S_P = \{\emptyset\}$, which is a set by the Infinity and Subset axioms (or by Pairing applied to $\emptyset$).

(c) Suppose $S_P$ is a set and $P(S_P)$ is true. By definition of $S_P$,
$$S_P \in S_P \iff P(S_P),$$
so $S_P \in S_P$, that is, the set $S_P$ is a member of itself. But the Foundation axiom implies $a \notin a$ for every set $a$ (Problem 8.40), a contradiction. Therefore $P(S_P)$ is false.

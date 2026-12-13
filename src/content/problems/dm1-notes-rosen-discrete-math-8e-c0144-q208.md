---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q208"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 82
question_label: "82"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

82. Show that a set $S$ is infinite if and only if there is a proper subset $A$ of $S$ such that there is a one-to-one correspondence between $A$ and $S$.

## Hint

For the forward direction, pull a countably infinite sequence $s_1, s_2, \ldots$ out of $S$ (possible because $S$ is infinite) and shift it by one to build the bijection with $S - \{s_1\}$. For the reverse direction, compare cardinalities of finite sets: a proper subset of a finite set is strictly smaller.

## Solution

(⇒) Suppose $S$ is infinite. Then $S$ contains a countably infinite subset $\{s_1, s_2, s_3, \ldots\}$ of distinct elements (choose $s_1$, then $s_2$, and so on, each time a new element, which is possible since $S$ never runs out). Let $A = S - \{s_1\}$, a proper subset. Define $f : A \to S$ by
$f(s_{k+1}) = s_k$ for $k \ge 1$, and $f(x) = x$ for $x \in S - \{s_1, s_2, \ldots\}$.
$f$ is a bijection: every element $s_k$ has preimage $s_{k+1}$ (and $s_1$ has none in $A$, but no element needs it), elements outside the sequence are fixed. So there is a one-to-one correspondence between the proper subset $A$ and $S$.

(⇐) Suppose $A$ is a proper subset of $S$ with a one-to-one correspondence $f : A \to S$. If $S$ were finite, then $A$, being a proper subset of a finite set, would have strictly fewer elements than $S$, and no bijection $A \to S$ could exist (a bijection preserves cardinality). Contradiction, so $S$ is infinite.

(Note: the forward direction uses the usual choice of a countably infinite subset, standard in this text.)

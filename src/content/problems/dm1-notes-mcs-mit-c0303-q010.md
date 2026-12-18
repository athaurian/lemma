---
id: "dm1-notes-mcs-mit-c0303-q010"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 10
question_label: "8.10"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 328 / book p. 320)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A collection $C$ of sets is called a chain when, given any two sets in $C$, one is a subset of the other. Prove that if $\mathcal{F}$ is chain of finite sets, then $\bigcup \mathcal{F}$ is countable. (Notice that without the chain condition, every set is the union of its finite subsets.)

## Hint

In a chain, two sets of the same finite size must be equal, so the chain has at most countably many members.

## Solution

Let $\mathcal{F}$ be a chain of finite sets. If $F, G \in \mathcal{F}$ have the same finite size, then one is a subset of the other, say $F \subseteq G$. Since $|F| = |G|$ and both are finite, $F = G$. So distinct members of $\mathcal{F}$ have distinct sizes, and for each $n \in \mathbb{N}$ there is at most one member of size $n$. This makes $\mathcal{F}$ countable.

Write $\mathcal{F} = \{F_0, F_1, F_2, \ldots\}$ (possibly a finite list). Then
$$\bigcup \mathcal{F} = \bigcup_{i} F_i,$$
a countable union of finite sets, which is countable (Problem 8.24). Concretely, list the elements of $F_0$ followed by the new elements of each later $F_i$. Each element of the union occurs at some finite stage.

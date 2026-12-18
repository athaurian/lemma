---
id: "dm1-notes-mcs-mit-c0264-q017"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 17
question_label: "7.17"
points: null
language: "en"
topics:
  - "sets"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 276 / book p. 268)"
rubric_files: []
references:
  - kind: problem
    id: dm1-notes-mcs-mit-c0264-q020
  - kind: definition
    label: Definition 7.2.1
    source: md_01/refs/mcs_mit.pdf
    page: 230
    excerpt: "Definition 7.2.1. Recursively define the set RecMatch of strings as follows: \x0F Base case: \x15 2 RecMatch. \x0F Constructor case: If s; t 2 RecMatch, then"
has_diagram: false
has_illegible: false
---

## Problem

The set RecMatch of strings of matched brackets is defined recursively in Definition 7.2.1, and an alternative definition as the set AmbRecMatch is given in 7.2.4.

Fill in the following parts of a proof by structural induction that
$$\text{RecMatch} \subseteq \text{AmbRecMatch}: \qquad (*)$$
(As a matter of fact, AmbRecMatch = RecMatch, though we won't prove this here -- see Problem 7.20.)

(a) State an induction hypothesis suitable for proving $(*)$ by structural induction.

(b) State and prove the base case.

(c) Prove the inductive step.

An advantage of the RecMatch definition is that it is unambiguous, while the definition of AmbRecMatch is ambiguous.

(d) Give an example of a string whose membership in AmbRecMatch is ambiguously derived.

(e) Briefly explain what advantage unambiguous recursive definitions have over ambiguous ones. (Remember that "ambiguous recursive definition" has a technical mathematical meaning which does not imply that the ambiguous definition is unclear.)

## Hint

Recall Definition 7.2.1: $\lambda \in \text{RecMatch}$, and $[s]t \in \text{RecMatch}$ when $s, t \in \text{RecMatch}$. Definition 7.2.4: $\lambda \in \text{AmbRecMatch}$, and $[s]$ and $st$ are in AmbRecMatch when $s, t \in \text{AmbRecMatch}$. For (d), find a string with two parses.

## Solution

Recall the two definitions.
- Definition 7.2.1: RecMatch has base case $\lambda$ and constructor case $[s]t$ for $s, t \in \text{RecMatch}$.
- Definition 7.2.4: AmbRecMatch has base case $\lambda$ and constructor cases $[s]$ and $st$ for $s, t \in \text{AmbRecMatch}$.

(a) Induction hypothesis: $P(s) :\iff s \in \text{AmbRecMatch}$, for all $s \in \text{RecMatch}$.

(b) Base case: $s = \lambda$. Then $s \in \text{AmbRecMatch}$ by the base case of Definition 7.2.4.

(c) Inductive step: let $s = [u]v$ with $u, v \in \text{RecMatch}$. By the induction hypothesis $u, v \in \text{AmbRecMatch}$. The constructor case of AmbRecMatch gives $[u] \in \text{AmbRecMatch}$, and then $[u]v \in \text{AmbRecMatch}$ by its concatenation constructor. This proves $P(s)$.

(d) The string $[][]$ has two derivations: as $st$ with $s = t = []$, and as $[s]t$ with $s = \lambda$ and $t = []$.

(e) An unambiguous definition gives every element exactly one derivation, so a function defined recursively on the definition is automatically well-defined. For an ambiguous definition, a recursively defined function may be inconsistent unless one proves that all derivations of the same element agree.

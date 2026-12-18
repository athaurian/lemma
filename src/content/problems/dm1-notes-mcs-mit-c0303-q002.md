---
id: "dm1-notes-mcs-mit-c0303-q002"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 2
question_label: "8.2"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 324 / book p. 316)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Describe an example of two uncountable sets $A$ and $B$ such that there is no bijection between $A$ and $B$.

## Hint

Cantor's theorem shows that a set is strictly smaller than its power set. Strictness rules out a surjection, and a bijection is a surjection.

## Solution

Take $A := \boxed{\operatorname{pow}(\mathbb{N})}$ and $B := \boxed{\operatorname{pow}(A)}$.

Both sets are uncountable. Corollary 8.1.13 states that $\operatorname{pow}(\mathbb{N})$ is uncountable. Cantor's Theorem 8.1.12 establishes $A \mathrel{\text{strict}} B$, that is, $\operatorname{NOT}(A \mathrel{\text{surj}} B)$. If $B$ were countable then $A$, being uncountable, would surject onto $B$ by Lemma 8.1.3.2 applied to $A \mathrel{\text{surj}} \mathbb{N} \mathrel{\text{surj}} B$, a contradiction. So $B$ is uncountable too.

No bijection $A \to B$ exists. A bijection is in particular a surjection, and $A \mathrel{\text{strict}} B$ says that no surjection from $A$ to $B$ exists.

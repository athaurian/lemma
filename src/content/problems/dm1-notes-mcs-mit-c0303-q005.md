---
id: "dm1-notes-mcs-mit-c0303-q005"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 5
question_label: "8.5"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 325 / book p. 317)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $S$ is an infinite set, then $\operatorname{pow}(S)$ is uncountable.

## Hint

Combine two facts. An infinite set surjects onto $\mathbb{N}$, and Cantor's theorem forbids a surjection from a set onto its own power set.

## Solution

Assume for the sake of contradiction that $\operatorname{pow}(S)$ is countable.

Since $S$ is infinite, Lemma 8.1.11 yields $S \mathrel{\text{surj}} \mathbb{N}$.

Since $\operatorname{pow}(S)$ is countable and infinite, Lemma 8.1.9 applies and $\mathbb{N} \mathrel{\text{surj}} \operatorname{pow}(S)$.

By Lemma 8.1.3.2, composing the two surjections produces $S \mathrel{\text{surj}} \operatorname{pow}(S)$.

Cantor's Theorem 8.1.12 states $S \mathrel{\text{strict}} \operatorname{pow}(S)$, that is, $\operatorname{NOT}(S \mathrel{\text{surj}} \operatorname{pow}(S))$. This contradicts the previous line, so $\operatorname{pow}(S)$ is uncountable.

---
id: "dm1-notes-mcs-mit-c0303-q009"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 9
question_label: "8.9"
points: null
language: "en"
topics:
  - "sets"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 327 / book p. 319)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that the set of all finite subsets of positive integers is countable. Hint: Classify the subsets by the sum of their elements.

## Hint

For each $n$, only finitely many finite subsets of $\mathbb{Z}^{+}$ have element sum $n$, and every finite subset has some sum.

## Solution

Let $S$ be the set of finite subsets of $\mathbb{Z}^{+}$. For $F \in S$ define $\operatorname{sum}(F) := \sum_{x \in F} x$, with $\operatorname{sum}(\emptyset) = 0$, and let
$$S_n := \{F \in S : \operatorname{sum}(F) = n\}.$$
Every element of $S_n$ is a subset of $\{1, 2, \ldots, n\}$, so $S_n$ is finite (it has at most $2^n$ elements). Every finite subset has a finite sum, so $S = \bigcup_{n \in \mathbb{N}} S_n$.

A countable union of finite sets is countable (Problem 8.24). Hence $S$ is countable. Concretely, list the subsets by increasing sum, and within one sum by any fixed order. Every finite subset appears at a finite position in that list.

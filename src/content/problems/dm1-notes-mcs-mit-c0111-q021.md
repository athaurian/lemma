---
id: "dm1-notes-mcs-mit-c0111-q021"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 21
question_label: "4.21"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 134)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Give an example of a relation $R$ that is a total injective function from a set $A$ to itself but is not a bijection.

## Hint

A finite set cannot work: a total injective function from a finite set to itself is a bijection. Use an infinite set.

## Solution

Let $A = \mathbb{N} = \{0, 1, 2, \ldots\}$ and let
$$R = \{(n, n+1) \mid n \in \mathbb{N}\}, \qquad \text{that is, } R(n) = n + 1.$$

- Total: every $n$ has an arrow to $n+1$.
- Function: each $n$ has exactly one arrow out.
- Injective: if $n_1 + 1 = n_2 + 1$ then $n_1 = n_2$, so no element receives two arrows.
- Not a bijection: $0$ has no incoming arrow, so $R$ is not surjective.

The finiteness restriction is essential: for a finite $A$, a total injective function $A \to A$ is surjective and hence a bijection, because $A$ and its image have the same number of elements.

## Rubric Notes

(No rubric exists for this unit.)

---
id: "dm1-notes-mcs-mit-c0713-q29"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 53
question_label: "Problem 15.53"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q29.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 726 / book p. 718)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.53.

Use the Pigeonhole Principle to determine the smallest nonnegative integer $n$ such that every set of $n$ integers is guaranteed to contain three integers that are congruent mod 211. Clearly indicate what are the pigeons, holes, and rules for assigning a pigeon to a hole, and give the value of $n$.

## Hint

The holes are the 211 residue classes. Two per class is possible, a third in some class is forced one card later.

## Solution

- **Pigeons:** the $n$ integers.
- **Holes:** the 211 residue classes modulo 211, with each integer assigned to its remainder.
- **Rule:** each integer goes to its remainder class.

With $n = 422 = 2\cdot 211$ the integers could consist of two representatives of each residue class, so no three are congruent. With $n = 423 = 2\cdot 211 + 1$, some class receives at least $\lceil 423/211 \rceil = 3$ integers, which are pairwise congruent mod 211. Hence the smallest $n$ is $\boxed{423}$.

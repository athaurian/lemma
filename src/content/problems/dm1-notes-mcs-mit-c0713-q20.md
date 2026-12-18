---
id: "dm1-notes-mcs-mit-c0713-q20"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 44
question_label: "Problem 15.44"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 723 / book p. 715)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.44.

Suppose $2n+1$ numbers are selected from $\{1,2,3,\ldots,4n\}$. Using the Pigeonhole Principle, show that there must be two selected numbers whose difference is 2. Clearly indicate what are the pigeons, holes, and rules for assigning a pigeon to a hole.

## Hint

Partition the $4n$ numbers into $2n$ pairs of numbers that differ by 2, one pair collection for the odds and one for the evens.

## Solution

Partition $\{1,\ldots,4n\}$ into the $2n$ holes

$$\{1,3\},\{5,7\},\ldots,\{4n-3,4n-1\},\quad \{2,4\},\{6,8\},\ldots,\{4n-2,4n\}.$$

Each hole is a pair of numbers whose difference is 2, and the holes are disjoint and cover all $4n$ numbers. The pigeons are the $2n+1$ selected numbers, and the rule assigns each selected number to the unique hole that contains it. Since $2n+1 > 2n$, two selected numbers land in the same hole, and the two elements of any hole differ by 2.

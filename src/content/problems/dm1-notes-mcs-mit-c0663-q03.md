---
id: "dm1-notes-mcs-mit-c0663-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 3
question_label: "15.3"
points: null
language: "en"
topics:
  - "counting-rules"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q03.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 702)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many total functions are there from set $A$ to set $B$ if $|A| = 3$ and $|B| = 7$?

## Hint

A total function is determined by an independent choice of image for each element of the domain.

## Solution

Write $A = \{a_1, a_2, a_3\}$. A total function $f \colon A \to B$ is determined by the triple
$$(f(a_1), f(a_2), f(a_3)) \in B \times B \times B.$$
Each of the three entries can be any of the 7 elements of $B$, independently, so by the Product Rule there are
$$7^3 = \boxed{343}$$
total functions.

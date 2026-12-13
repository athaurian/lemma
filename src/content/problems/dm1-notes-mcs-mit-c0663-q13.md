---
id: "dm1-notes-mcs-mit-c0663-q13"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 13
question_label: "15.13"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q13.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 707)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many different ways are there to select an unordered bundle of three dozen colored roses if red, yellow, pink, white, purple and orange roses are available? Please explain your answer (you may leave it un-simplified).

## Hint

An unordered bundle is a multiset, so use the stars-and-bars count for distributing 36 identical slots among 6 colors.

## Solution

A bundle is determined by the number of roses of each of the 6 colors, so it is a 6-tuple $(r, y, p, w, u, o)$ of nonnegative integers with
$$r + y + p + w + u + o = 36.$$
By the stars-and-bars rule (36 stars and $6 - 1 = 5$ bars), the number of solutions is
$$\binom{36 + 6 - 1}{36} = \binom{41}{36} = \binom{41}{5} = \boxed{749{,}398}.$$

---
id: "dm1-notes-mcs-mit-c0663-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 4
question_label: "15.4"
points: null
language: "en"
topics:
  - "sets"
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q04.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 702-703)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $X$ be the six element set $\{x_1, x_2, x_3, x_4, x_5, x_6\}$.

(a) How many subsets of $X$ contain $x_1$?

(b) How many subsets of $X$ contain $x_2$ and $x_3$ but do not contain $x_6$?

## Hint

Once the membership of the named elements is fixed, every remaining element is independently either in or out.

## Solution

(a) A subset containing $x_1$ consists of $x_1$ together with any subset of the other five elements, so there are $2^5 = \boxed{32}$ of them.

(b) Here $x_2$ and $x_3$ must be in and $x_6$ must be out. Each of the remaining elements $x_1, x_4, x_5$ is free, so there are $2^3 = \boxed{8}$ such subsets.

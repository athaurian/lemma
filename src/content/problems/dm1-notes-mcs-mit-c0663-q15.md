---
id: "dm1-notes-mcs-mit-c0663-q15"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 15
question_label: "15.15"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q15.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 707-708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Six women and nine men are on the faculty of a school's EECS department. The individuals are distinguishable. How many ways are there to select a committee of 5 members if at least 1 woman must be on the committee?

## Hint

Count all 5-member committees and subtract those with no woman (all men).

## Solution

There are 15 faculty members, so there are $\binom{15}{5} = 3003$ committees of 5. The committees with no woman consist of 5 men, and there are $\binom{9}{5} = 126$ of them. Subtracting,
$$\binom{15}{5} - \binom{9}{5} = 3003 - 126 = \boxed{2877}.$$

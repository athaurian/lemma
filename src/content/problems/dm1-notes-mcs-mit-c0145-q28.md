---
id: "dm1-notes-mcs-mit-c0145-q28"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 28
question_label: "5.28"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q28.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 178)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.28.** A group of $n \ge 1$ people can be divided into teams, each containing either 4 or 7 people. What are all the possible values of $n$? Use induction to prove that your answer is correct.

## Hint

Every $n \ge 18$ is possible because adding a team of 4 covers $n + 4$, with base cases 18, 19, 20 and 21.

## Solution

The possible values are

$$\boxed{n \in \{4, 7, 8, 11, 12, 14, 15, 16\} \cup \{n : n \ge 18\}}.$$

The excluded values are $1, 2, 3, 5, 6, 9, 10, 13, 17$.

First, the listed small values are attained: $4 = 4$, $7 = 7$, $8 = 4+4$, $11 = 4+7$, $12 = 4+4+4$, $14 = 7+7$, $15 = 4+4+7$, $16 = 4+4+4+4$.

For all $n \ge 18$ use strong induction with base cases

$$18 = 4+7+7, \quad 19 = 4+4+4+7, \quad 20 = 4+4+4+4+4, \quad 21 = 7+7+7.$$

Inductive step: if $n \ge 22$, then $n - 4 \ge 18$, so by the induction hypothesis $n - 4$ people can be divided into teams, and adding one team of 4 handles $n$.

The excluded values are impossible: checking $n - 7b$ for $b = 0, 1, \ldots$ until it becomes negative, none of $1, 2, 3, 5, 6, 9, 10, 13, 17$ is a nonnegative multiple of 4.

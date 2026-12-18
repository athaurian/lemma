---
id: "dm1-notes-mcs-mit-c0713-q31"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 55
question_label: "Problem 15.55"
points: null
language: "en"
topics:
  - "counting-rules"
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q31.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 727 / book p. 719)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.55.

The working days in the next year can be numbered $1, 2, 3, \ldots, 300$. I'd like to avoid as many as possible.

- On even-numbered days, I'll say I'm sick.
- On days that are a multiple of 3, I'll say I was stuck in traffic.
- On days that are a multiple of 5, I'll refuse to come out from under the blankets.

In total, how many work days will I avoid in the coming year?

## Hint

The three sets of days overlap. Use Inclusion-Exclusion with the sets of even days, multiples of 3 and multiples of 5, counting each intersection as the multiples of the least common multiple.

## Solution

Let $E$ be the even days, $T$ the multiples of 3 and $F$ the multiples of 5 among $1,\ldots,300$. By Inclusion-Exclusion,

$$|E \cup T \cup F| = |E| + |T| + |F| - |E\cap T| - |E\cap F| - |T\cap F| + |E\cap T\cap F|.$$

In $1,\ldots,300$ the counts are $|E| = 150$, $|T| = 100$ and $|F| = 60$. The pairwise intersections have $|E\cap T| = 50$ (multiples of 6), $|E\cap F| = 30$ (multiples of 10) and $|T\cap F| = 20$ (multiples of 15), and the triple intersection has $|E\cap T\cap F| = 10$ (multiples of 30).

So the number of avoided days is

$$150 + 100 + 60 - 50 - 30 - 20 + 10 = \boxed{220}.$$

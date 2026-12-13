---
id: "dm1-notes-mcs-mit-c0663-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 2
question_label: "15.2"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q02.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 702)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In how many different ways is it possible to answer the next chapter's practice problems if:

- the first problem has four true/false questions,
- the second problem requires choosing one of four alternatives, and
- the answer to the third problem is an integer $\ge 15$ and $\le 20$?

## Hint

Use the Product Rule. Count the options for each problem separately, then multiply.

## Solution

The first problem has $2^4 = 16$ answer patterns (each of the four questions is true or false), the second has 4 alternatives, and the third has $20 - 15 + 1 = 6$ possible integers. By the Product Rule the number of ways to answer all three problems is
$$2^4 \cdot 4 \cdot 6 = 16 \cdot 4 \cdot 6 = \boxed{384}.$$

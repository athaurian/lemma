---
id: "dm1-notes-mcs-mit-c0663-q20"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 20
question_label: "15.20"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q20.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 710)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to pick three distinct numbers from the integer interval $[1::15]$ such that the sum of the numbers is divisible by three?

## Hint

Classify the numbers by their residue modulo 3. A sum is divisible by 3 when the three residues are all equal or all different.

## Solution

The interval $[1::15]$ splits into three residue classes modulo 3, each with 5 elements:
$$\{3, 6, 9, 12, 15\}, \quad \{1, 4, 7, 10, 13\}, \quad \{2, 5, 8, 11, 14\}.$$
A sum of three numbers is divisible by 3 exactly when the three residues are all equal or all different. All equal: 3 choices of residue, $\binom{5}{3} = 10$ triples each, giving 30. All different: $5 \cdot 5 \cdot 5 = 125$ triples. The total is
$$3\binom{5}{3} + 5^3 = 30 + 125 = \boxed{155}.$$

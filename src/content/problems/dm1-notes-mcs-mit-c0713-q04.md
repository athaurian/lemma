---
id: "dm1-notes-mcs-mit-c0713-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 28
question_label: "Problem 15.28"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q04.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 715 / book p. 707)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.28.

How many different permutations are there of the sequence of letters in "MISSISSIPPI"?

## Hint

The letters repeat. Use the multinomial count $n!/(n_1!\,n_2!\cdots)$ for a word of length $n$ with $n_i$ copies of each distinct letter.

## Solution

MISSISSIPPI has 11 letters: M once, I four times, S four times and P twice. The number of distinct permutations is the multinomial coefficient

$$\frac{11!}{1!\,4!\,4!\,2!} = \frac{39{,}916{,}800}{24\cdot 24\cdot 2} = \boxed{34{,}650}.$$

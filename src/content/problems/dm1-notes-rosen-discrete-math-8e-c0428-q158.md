---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q158"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 31
question_label: "6.3 Exercise 31"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q158.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

How many 4-permutations of the positive integers not exceeding 100 contain three consecutive integers $k$, $k+1$, $k+2$, in the correct order

a) where these consecutive integers can perhaps be separated by other integers in the permutation?

b) where they are in consecutive positions in the permutation?

## Hint

Count a 4-permutation by the set of its four values. A set that is not four consecutive integers can contain at most one such triple, otherwise it is exactly four consecutive integers.

## Solution

Let the four values be a set $S$ of size 4. A set that is not four consecutive integers contains at most one triple $\{k,k+1,k+2\}$; four consecutive integers contain two.

a) For a non-consecutive set with a triple, the triple can be placed in order in 4 ways (the fourth value fills the remaining position). The number of pairs (triple, fourth value not extending it) is $(M-4)(M-3)$ with $M = 100$, giving $96 \cdot 97$ sets. Each of the $97$ four-consecutive sets gives $4 + 4 - 1 = 7$ permutations. Total:
$$4 \cdot 96 \cdot 97 + 7 \cdot 97 = 37{,}248 + 679 = \boxed{37{,}927}.$$

b) The triple must occupy positions 1-3 or 2-4: $2 \cdot 98 \cdot 97$ arrangements. For a four-consecutive set each permutation containing both triples is counted twice, and exactly one permutation ($v,v+1,v+2,v+3$) does so per set of 97. Total:
$$2 \cdot 98 \cdot 97 - 97 = 19{,}012 - 97 = \boxed{18{,}915}.$$

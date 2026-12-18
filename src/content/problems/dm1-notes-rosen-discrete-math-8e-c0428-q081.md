---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q081"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 3
question_label: "6.2 Exercise 3"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q081.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 449)"
rubric_files: []
has_diagram: false
---

## Problem

A drawer contains a dozen brown socks and a dozen black socks, all unmatched. A man takes socks out at random in the dark.

a) How many socks must he take out to be sure that he has at least two socks of the same color?

b) How many socks must he take out to be sure that he has at least two black socks?

## Hint

Think of the two colors as boxes. For (b) remember that all twelve brown socks could be drawn before any black one.

## Solution

a) With two colors, taking $\boxed{3}$ socks guarantees two of the same color, since 2 socks could be one brown and one black.

b) In the worst case he first draws all 12 brown socks and 1 black sock, which gives only one black sock. Hence $\boxed{14}$ socks guarantee at least two black ones.

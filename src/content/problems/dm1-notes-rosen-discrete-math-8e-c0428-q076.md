---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q076"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 76
question_label: "6.1 Exercise 76"
points: null
language: "en"
topics:
  - "counting-rules"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

Use mathematical induction to prove the product rule for $m$ tasks from the product rule for two tasks.

## Hint

Induct on $m$, grouping the first $m-1$ tasks.

## Solution

Base case $m = 2$: this is the product rule for two tasks.

Inductive step: assume the product rule holds for $m-1$ tasks, so the first $m-1$ tasks can be done in $n_1 \cdots n_{m-1}$ ways. Treat them as one task and apply the two-task product rule with the $m$-th task:
$$(n_1 \cdots n_{m-1}) \cdot n_m = n_1 \cdots n_m.$$
This proves the claim for $m$ tasks, and by induction for all $m \ge 2$.

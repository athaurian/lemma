---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q074"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 74
question_label: "6.1 Exercise 74"
points: null
language: "en"
topics:
  - "counting-rules"
  - "propositional-logic"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q074.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

Use the product rule to show that there are $2^{2^n}$ different truth tables for propositions in $n$ variables.

## Hint

A truth table has one row per assignment of the $n$ variables, and each row is either true or false.

## Solution

There are $2^n$ rows, one for each assignment of truth values to the $n$ variables. Each row can be marked true or false independently, so by the product rule there are
$$\boxed{2^{2^n}}$$
different truth tables.

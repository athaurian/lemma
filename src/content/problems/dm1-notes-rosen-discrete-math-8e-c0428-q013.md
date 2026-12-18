---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q013"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 13
question_label: "6.1 Exercise 13"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q013.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings with length not exceeding $n$, where $n$ is a positive integer, consist entirely of 1s, not counting the empty string?

## Hint

For each length there is exactly one all-ones string.

## Solution

For each length $k$ with $1 \le k \le n$ there is exactly one string consisting entirely of 1s, namely $11\cdots 1$ with $k$ ones. Hence there are $\boxed{n}$ such strings.

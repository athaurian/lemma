---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q017"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 17
question_label: "6.1 Exercise 17"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q017.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many strings of five ASCII characters contain the character @ ("at" sign) at least once? [Note: There are 128 different ASCII characters.]

## Hint

Subtract the strings without @ from all five-character ASCII strings.

## Solution

There are $128^5$ strings of five ASCII characters and $127^5$ that avoid @, so the number containing @ at least once is
$$128^5 - 127^5 = 34{,}359{,}738{,}368 - 33{,}038{,}369{,}407 = \boxed{1{,}321{,}368{,}961}.$$

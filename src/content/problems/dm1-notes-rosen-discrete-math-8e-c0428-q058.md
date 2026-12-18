---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q058"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 58
question_label: "6.1 Exercise 58"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q058.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

The name of a variable in the C programming language is a string that can contain uppercase letters, lowercase letters, digits, or underscores. Further, the first character in the string must be a letter, either uppercase or lowercase, or an underscore. If the name of a variable is determined by its first eight characters, how many different variables can be named in C? (Note that the name of a variable may contain fewer than eight characters.)

## Hint

Count the choices for the first character and for each of the remaining seven.

## Solution

The first character is one of $52$ letters or an underscore: $53$ choices. Each of the remaining seven characters is one of $52$ letters, $10$ digits, or underscore: $63$ choices. Hence there are
$$53 \cdot 63^7 = \boxed{208{,}765{,}973{,}875{,}851}$$
variables.

---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q062"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 62
question_label: "6.1 Exercise 62"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q062.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

A key in the Vigenère cryptosystem is a string of English letters, where the case of the letters does not matter. How many different keys for this cryptosystem are there with three, four, five, or six letters?

## Hint

Case does not matter, so each letter has 26 possibilities. Sum over the four lengths.

## Solution

Each letter has $26$ possibilities, so the number is
$$26^3 + 26^4 + 26^5 + 26^6 = 17{,}576 + 456{,}976 + 11{,}881{,}376 + 308{,}915{,}776 = \boxed{321{,}271{,}704}.$$

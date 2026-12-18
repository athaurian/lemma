---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q005"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 5
question_label: "6.1 Exercise 5"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q005.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

Six different airlines fly from New York to Denver and seven fly from Denver to San Francisco. How many different pairs of airlines can you choose on which to book a trip from New York to San Francisco via Denver, when you pick an airline for the flight to Denver and an airline for the continuation flight to San Francisco?

## Hint

The trip is a sequence of two flights, so multiply the numbers of airlines for the two legs.

## Solution

There are $6$ choices for the first leg and $7$ for the second leg, so by the product rule there are $6 \cdot 7 = \boxed{42}$ pairs of airlines.

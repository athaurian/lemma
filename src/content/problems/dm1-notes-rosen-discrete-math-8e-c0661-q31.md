---
id: dm1-notes-rosen-discrete-math-8e-c0661-q31
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 31
question_label: Exercise 31
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q31.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0661-q12
  - kind: problem
    label: Exercise 30
    id: dm1-notes-rosen-discrete-math-8e-c0661-q30
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0661-q32
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q32
---

## Problem

What are the equivalence classes of the bit strings in Exercise 30 for the equivalence relation from Exercise 12?

## Hint

Exercise 12 relates strings whose tails after the first three bits are equal. For each string, delete the first three bits and describe all strings with that tail.

## Solution

The relation is $x \sim y$ if and only if $x$ and $y$ agree from the fourth bit onward, that is, they have the same tail after the first three bits.

a) 010 has an empty tail. Its class is the set of all bit strings of length exactly 3, since a string with an empty tail has length at most 3.

b) 1011 has tail 1. Its class is the set of all bit strings of length 4 that end in 1.

c) 11111 has tail 11. Its class is the set of all bit strings of length 5 that end in 11.

d) 01010101 has tail 10101. Its class is the set of all bit strings of length 8 that end in 10101.

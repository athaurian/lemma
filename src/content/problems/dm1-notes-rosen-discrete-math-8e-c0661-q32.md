---
id: dm1-notes-rosen-discrete-math-8e-c0661-q32
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 32
question_label: Exercise 32
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q32.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0661-q13
  - kind: problem
    label: Exercise 30
    id: dm1-notes-rosen-discrete-math-8e-c0661-q30
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q31
---

## Problem

What are the equivalence classes of the bit strings in Exercise 30 for the equivalence relation from Exercise 13?

## Hint

Exercise 13 relates strings with equal first bits and equal third bits. For each string, read the pair (bit 1, bit 3).

## Solution

The relation is $x \sim y$ if and only if $x$ and $y$ have the same first bit and the same third bit.

a) 010 has (bit 1, bit 3) = (0, 0).

b) 1011 has (bit 1, bit 3) = (1, 1).

c) 11111 has (bit 1, bit 3) = (1, 1).

d) 01010101 has (bit 1, bit 3) = (0, 0).

Among these strings, two classes occur. The class with first and third bits 0 contains 010 and 01010101. The class with first and third bits 1 contains 1011 and 11111.

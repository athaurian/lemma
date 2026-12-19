---
id: dm1-notes-rosen-discrete-math-8e-c0661-q30
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 30
question_label: Exercise 30
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q30.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)
rubric_files: []
has_diagram: false
has_illegible: false
references:
- kind: problem
  id: dm1-notes-rosen-discrete-math-8e-c0661-q11
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q192
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q192
---

## Problem

What are the equivalence classes of these bit strings for the equivalence relation in Exercise 11?

a) 010

b) 1011

c) 11111

d) 01010101

## Hint

Exercise 11 relates strings that agree in their first three bits. Read off the first three bits of each string.

## Solution

The relation is $x \sim y$ if and only if $x$ and $y$ agree in their first three bits.

a) $[010]$ is the set of bit strings of length at least 3 that start with 010.

b) $[1011]$ is the set of bit strings of length at least 3 that start with 101.

c) $[11111]$ is the set of bit strings of length at least 3 that start with 111.

d) $[01010101]$ is the set of bit strings of length at least 3 that start with 010.

In particular, 010 and 01010101 have the same class, since both begin with 010.

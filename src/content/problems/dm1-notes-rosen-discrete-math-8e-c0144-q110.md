---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q110"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 59
question_label: "59"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q110.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0144-q109
has_diagram: false
has_illegible: false
---

## Problem

59. Using the same universal set as in the last exercise, find the set specified by each of these bit strings.

a) 11 1100 1111 $\quad$ b) 01 0111 1000 $\quad$ c) 10 0000 0001

## Hint

Read the string left to right as positions 1 through 10 of $U$: a 1 means the element is in the set, a 0 means it is not.

## Solution

a) $1111001111$: bits 1, 2, 3, 4, 7, 8, 9, 10 are 1, so the set is $\boxed{\{1, 2, 3, 4, 7, 8, 9, 10\}}$.

b) $0101111000$: bits 2, 4, 5, 6, 7 are 1, so the set is $\boxed{\{2, 4, 5, 6, 7\}}$.

c) $1000000001$: bits 1 and 10 are 1, so the set is $\boxed{\{1, 10\}}$.

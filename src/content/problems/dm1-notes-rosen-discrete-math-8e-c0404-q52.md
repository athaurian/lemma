---
id: dm1-notes-rosen-discrete-math-8e-c0404-q52
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 52
question_label: '5.4 #34'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q49
references:
  - kind: problem
    label: Exercise 32
    id: dm1-notes-rosen-discrete-math-8e-c0404-q50

---

## Problem

34. Is the recursive or the iterative algorithm for finding the sequence in Exercise 32 more efficient?

## Hint

Count how often each term is recomputed by the recursion.

## Solution

The iterative algorithm is more efficient.

The recursive algorithm recomputes terms many times: $a_n$ calls $a_{n-1}$, $a_{n-2}$, $a_{n-3}$, and each of those is recomputed from scratch, so the number of calls grows like a tribonacci-type exponential. The iterative algorithm computes each term once, using $n-2$ additions and $O(1)$ extra space.

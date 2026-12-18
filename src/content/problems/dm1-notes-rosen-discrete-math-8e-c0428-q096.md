---
id: dm1-notes-rosen-discrete-math-8e-c0428-q096
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle
paper_slug: dm1-notes-rosen-discrete-math-8e-c0428
question_number: 18
question_label: 6.2 Exercise 18
points: null
language: en
topics:
- counting-rules
proposed_topics:
- pigeonhole-principle
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q096.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q095
---

## Problem

How many numbers must be selected from the set $\{1, 3, 5, 7, 9, 11, 13, 15\}$ to guarantee that at least one pair of these numbers add up to 16?

## Hint

Group the set into the four pairs that sum to 16.

## Solution

The pairs summing to 16 are $\{1,15\}, \{3,13\}, \{5,11\}, \{7,9\}$. Selecting 5 numbers forces two from the same pair, so 5 numbers guarantee a pair summing to 16 (4 do not: $\{1,3,5,7\}$).

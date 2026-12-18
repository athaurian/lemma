---
id: dm1-notes-rosen-discrete-math-8e-c0428-q095
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle
paper_slug: dm1-notes-rosen-discrete-math-8e-c0428
question_number: 17
question_label: 6.2 Exercise 17
points: null
language: en
topics:
- counting-rules
proposed_topics:
- pigeonhole-principle
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q095.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0428-q096
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q096
---

## Problem

How many numbers must be selected from the set $\{1, 2, 3, 4, 5, 6\}$ to guarantee that at least one pair of these numbers add up to 7?

## Hint

Group the set into the three pairs that sum to 7.

## Solution

The pairs summing to 7 are $\{1,6\}, \{2,5\}, \{3,4\}$. Selecting 4 numbers forces two from the same pair, so 4 numbers guarantee a pair summing to 7 (3 do not: $\{1,2,3\}$).

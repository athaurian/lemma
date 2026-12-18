---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q094"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 16
question_label: "6.2 Exercise 16"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

a) Show that if seven integers are selected from the first 10 positive integers, there must be at least two pairs of these integers with the sum 11.

b) Is the conclusion in part (a) true if six integers are selected rather than seven?

## Hint

The pairs summing to 11 are $\{1,10\}, \{2,9\}, \ldots, \{5,6\}$. For (a) show that at most one of the five pairs can be complete when only six elements are chosen.

## Solution

a) The set $\{1, \ldots, 10\}$ splits into five pairs summing to 11. If at most one pair were complete among seven selected numbers, the largest possible selection would be $2 + 4 \cdot 1 = 6$ numbers (two from one pair and at most one from each of the other four). Since $7 > 6$, at least two pairs are complete.

b) No: $\{1, 2, 3, 4, 5, 6\}$ contains only the complete pair $\{5, 6\}$.

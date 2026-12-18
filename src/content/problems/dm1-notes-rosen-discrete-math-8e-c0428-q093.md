---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q093"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 15
question_label: "6.2 Exercise 15"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

a) Show that if five integers are selected from the first eight positive integers, there must be a pair of these integers with a sum equal to 9.

b) Is the conclusion in part (a) true if four integers are selected rather than five?

## Hint

Group $\{1, \ldots, 8\}$ into the four pairs that sum to 9.

## Solution

a) The set $\{1, \ldots, 8\}$ splits into the four pairs $\{1,8\}, \{2,7\}, \{3,6\}, \{4,5\}$, each summing to 9. Selecting five integers means two come from the same pair, giving a pair with sum 9.

b) No: $\{1, 2, 3, 4\}$ contains no two elements summing to 9.

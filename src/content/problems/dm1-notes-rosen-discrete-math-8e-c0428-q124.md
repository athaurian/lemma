---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q124"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 46
question_label: "6.2 Exercise 46"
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
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 451)"
rubric_files: []
has_diagram: false
---

## Problem

There are 51 houses on a street. Each house has an address between 1000 and 1099, inclusive. Show that at least two houses have addresses that are consecutive integers.

## Hint

Pair the 100 possible addresses as $(1000, 1001), (1002, 1003), \ldots, (1098, 1099)$.

## Solution

The 100 possible addresses split into 50 pairs of consecutive integers: $\{1000, 1001\}, \{1002, 1003\}, \ldots, \{1098, 1099\}$. With 51 houses and 50 pairs, two houses have addresses in the same pair, and those addresses are consecutive.

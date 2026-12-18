---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q077"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 77
question_label: "77"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $n$ be an even integer. Show that it is possible for $n$ people to stand in a yard at mutually distinct distances so that when each person throws a pie at their nearest neighbor, everyone is hit by a pie.

## Hint

Pair the people up and place the pairs very far apart, with the two members of each pair very close together. Then each person's nearest neighbor is their partner, and partners hit each other.

## Solution

Let $n = 2m$. Put the people in $m$ pairs. Place the two members of each pair at distance $1$ from each other, and place the pairs at mutual distances greater than, say, $100$ (for example on a large circle). All pairwise distances are then distinct if the pairs are placed generically.

For any person, the nearest neighbor is their partner, at distance $1$, since every other person is more than $100$ away. Hence each person throws their pie at their partner, and each partner also throws at them, so every person is hit by exactly one pie. Thus everyone is hit, as required.

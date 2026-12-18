---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q210"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 35
question_label: "6.4 Exercise 35"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "sets"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q210.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Show that a nonempty set has the same number of subsets with an odd number of elements as it does subsets with an even number of elements.

## Hint

Fix an element $a$ and map each subset $T$ to $T \triangle \{a\}$.

## Solution

Let $S$ be nonempty and fix $a \in S$. The map $T \mapsto T \triangle \{a\}$ (add $a$ if absent, remove it if present) is a bijection on subsets of $S$ that changes the size by exactly 1, so it pairs every even-sized subset with an odd-sized one. Hence the two counts are equal.

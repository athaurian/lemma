---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q15"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 15
question_label: "15"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)"
has_diagram: false
has_illegible: false
---

## Problem

15. Can a relation on a set be neither reflexive nor irreflexive?

## Hint

Reflexive requires all diagonal pairs, irreflexive forbids all of them. A relation that contains some but not all diagonal pairs does neither.

## Solution

Yes. On $A = \{1, 2\}$, let $R = \{(1, 1)\}$.

- Not reflexive: $(2, 2) \notin R$.
- Not irreflexive: $(1, 1) \in R$.

Reflexivity and irreflexivity are not negations of each other. A relation can also be both only when $A = \emptyset$, and it fails both whenever it contains at least one but not all diagonal pairs.

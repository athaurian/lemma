---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q106"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 28
question_label: "6.2 Exercise 28"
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

Show that in a group of five people (where any two people are either friends or enemies), there are not necessarily three mutual friends or three mutual enemies.

## Hint

Arrange the five people in a cycle and call two people friends exactly when they are neighbors in the cycle.

## Solution

Let the people be $1, \ldots, 5$ around a cycle, with each person friends with the two neighbors and enemies with the other two. The friendship graph is $C_5$, which has no triangle, so there are no three mutual friends. Its complement (the enemy graph) is also $C_5$, so there are no three mutual enemies either.

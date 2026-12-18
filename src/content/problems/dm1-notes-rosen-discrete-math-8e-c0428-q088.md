---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q088"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 10
question_label: "6.2 Exercise 10"
points: null
language: "en"
topics:
  - "counting-rules"
  - "functions-and-sequences"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 449)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $f$ is a function from $S$ to $T$, where $S$ and $T$ are finite sets with $|S| > |T|$, then there are elements $s_1$ and $s_2$ in $S$ such that $f(s_1) = f(s_2)$, or in other words, $f$ is not one-to-one.

## Hint

Treat the elements of $T$ as boxes and the elements of $S$ as objects mapped into them.

## Solution

Each element of $S$ is mapped into one of the $|T|$ boxes (values). Since $|S| > |T|$, two distinct elements $s_1, s_2 \in S$ map to the same box, that is $f(s_1) = f(s_2)$. Hence $f$ is not one-to-one.

---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q116"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 38
question_label: "6.2 Exercise 38"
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

A computer network consists of six computers. Each computer is directly connected to at least one of the other computers. Show that there are at least two computers in the network that are directly connected to the same number of other computers.

## Hint

The possible numbers of connections are $1, 2, 3, 4, 5$: only five values for six computers.

## Solution

Since each computer is connected to at least one other, the possible numbers of connections are $1, 2, 3, 4, 5$ (at most five, since there are only five other computers). With six computers and five possible values, two computers have the same number of connections.

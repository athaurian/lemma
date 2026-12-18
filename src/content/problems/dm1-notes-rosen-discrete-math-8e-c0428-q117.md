---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q117"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 39
question_label: "6.2 Exercise 39"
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

A computer network consists of six computers. Each computer is directly connected to zero or more of the other computers. Show that there are at least two computers in the network that are directly connected to the same number of other computers. [Hint: It is impossible to have a computer linked to none of the others and a computer linked to all the others.]

## Hint

The six computers have connection counts in $\{0, \ldots, 5\}$, but the values 0 and 5 cannot both occur.

## Solution

The number of connections of each computer is one of $0, 1, \ldots, 5$. If some computer has 0 connections, then no computer has 5 (a computer with 5 would be connected to the one with 0). Otherwise all counts lie in $1, \ldots, 5$. In either case there are at most five possible values for six computers, so two computers have the same number of connections.

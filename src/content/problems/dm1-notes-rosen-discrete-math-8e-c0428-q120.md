---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q120"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 42
question_label: "6.2 Exercise 42"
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

Prove that at a party where there are at least two people, there are two people who know the same number of other people there.

## Hint

Each person knows between 0 and $n-1$ others, but 0 and $n-1$ cannot both occur.

## Solution

With $n$ people, each person knows at most $n-1$ others, so the number known lies in $\{0, 1, \ldots, n-1\}$. If someone knows nobody, nobody knows everybody, so only $n-1$ values occur; otherwise all values lie in $\{1, \ldots, n-1\}$, again $n-1$ values. With $n$ people and at most $n-1$ possible values, two people know the same number of others.

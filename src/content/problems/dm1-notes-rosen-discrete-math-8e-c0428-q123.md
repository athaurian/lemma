---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q123"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 45
question_label: "6.2 Exercise 45"
points: null
language: "en"
topics:
  - "counting-rules"
  - "functions-and-sequences"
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

Show that if $f$ is a function from $S$ to $T$, where $S$ and $T$ are nonempty finite sets and $m = \lceil |S|/|T| \rceil$, then there are at least $m$ elements of $S$ mapped to the same value of $T$. That is, show that there are distinct elements $s_1, s_2, \ldots, s_m$ of $S$ such that $f(s_1) = f(s_2) = \cdots = f(s_m)$.

## Hint

Apply the generalized pigeonhole principle to the $|S|$ objects placed in the $|T|$ boxes.

## Solution

The $|S|$ elements of $S$ are distributed among the $|T|$ values of $T$. By the generalized pigeonhole principle some value is taken by at least
$$\left\lceil \frac{|S|}{|T|} \right\rceil = m$$
elements, say distinct $s_1, \ldots, s_m$ with $f(s_1) = \cdots = f(s_m)$.

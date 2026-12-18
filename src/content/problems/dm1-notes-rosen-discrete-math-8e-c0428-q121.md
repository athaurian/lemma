---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q121"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 43
question_label: "6.2 Exercise 43"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 451)"
rubric_files: []
has_diagram: false
---

## Problem

An arm wrestler is the champion for a period of 75 hours. (Here, by an hour, we mean a period starting from an exact hour, such as 1 P.M., until the next hour.) The arm wrestler had at least one match an hour, but no more than 125 total matches. Show that there is a period of consecutive hours during which the arm wrestler had exactly 24 matches.

## Hint

Let $a_i$ be the total number of matches after $i$ hours. Consider the 152 numbers $a_i$ and $a_i + 24$ in the range $[0, 149]$.

## Solution

Let $a_i$ be the total number of matches in the first $i$ hours, for $i = 0, 1, \ldots, 75$. Then $a_0 = 0$, the $a_i$ are strictly increasing (at least one match per hour), and $a_{75} \le 125$.

Consider the $76 + 76 = 152$ numbers $a_0, \ldots, a_{75}$ and $a_0 + 24, \ldots, a_{75} + 24$. They all lie in $[0, 149]$, which has only 150 integers, so two of them are equal. Two $a_i$ cannot be equal, nor can two $a_i + 24$, so $a_j = a_i + 24$ with $i < j$. Then the hours $i+1, \ldots, j$ contain exactly $a_j - a_i = 24$ matches.

---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q002"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 2
question_label: "2"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q002.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 154)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. Use set builder notation to give a description of each of these sets.

a) $\{0, 3, 6, 9, 12\}$

b) $\{-3, -2, -1, 0, 1, 2, 3\}$

c) $\{m, n, o, p\}$

## Hint

Look for the pattern that generates the elements: multiples of a fixed number in (a), consecutive integers in (b), and four particular letters in (c). Many correct descriptions exist.

## Solution

a) The elements are the multiples of 3 from 0 to 12, so $\{0, 3, 6, 9, 12\} = \boxed{\{3k \mid k \in \mathbb{Z} \text{ and } 0 \le k \le 4\}}$ (equivalently $\{x \mid x = 3k \text{ for some } k \in \{0, 1, 2, 3, 4\}\}$).

b) These are exactly the integers from $-3$ to $3$, so $\{-3, -2, -1, 0, 1, 2, 3\} = \boxed{\{x \in \mathbb{Z} \mid -3 \le x \le 3\}}$.

c) $\{m, n, o, p\} = \boxed{\{x \mid x \text{ is one of the letters } m, n, o, p\}}$.

---
id: dm1-notes-rosen-discrete-math-8e-c0144-q192
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 66
question_label: '66'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q194
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q194
- dm1-notes-rosen-discrete-math-8e-c0144-q193
- dm1-notes-rosen-discrete-math-8e-c0144-q191
- dm1-notes-rosen-discrete-math-8e-c0144-q190
---

## Problem

66. Draw the graph of the function $f(x) = \lfloor x/2 \rfloor$ from $\mathbb{R}$ to $\mathbb{R}$.

## Hint

The value changes only when $x/2$ crosses an integer, i.e. at even integers. What is $f$ on $[0, 2)$?

## Solution

The graph is a staircase: $f(x) = k$ on $[2k, 2k + 2)$ for each integer $k$. The steps have width 2, jump at every even integer, and take the value $k$ (e.g. $0$ on $[0, 2)$, $1$ on $[2, 4)$, $-1$ on $[-2, 0)$). Draw each step as a horizontal segment with a filled left endpoint and an open right endpoint.

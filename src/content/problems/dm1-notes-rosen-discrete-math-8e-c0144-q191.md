---
id: dm1-notes-rosen-discrete-math-8e-c0144-q191
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 65
question_label: '65'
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
- dm1-notes-rosen-discrete-math-8e-c0144-q192
- dm1-notes-rosen-discrete-math-8e-c0144-q190
---

## Problem

65. Draw the graph of the function $f(x) = \lfloor 2x \rfloor$ from $\mathbb{R}$ to $\mathbb{R}$.

## Hint

Compute a few values: $f(0) = 0$, $f(0.25) = 0$, $f(0.5) = 1$, $f(-0.25) = -1$. The graph is a staircase with jumps where $2x$ crosses an integer.

## Solution

The graph is a staircase (step function): $f(x) = k$ for every $x$ with $k \le 2x < k + 1$, i.e. on the half-open interval $[k/2, (k+1)/2)$, for each integer $k$. So the steps have width $1/2$ and jump at every half-integer, with value $k$ on $[k/2, (k+1)/2)$. For example $f(x) = 0$ on $[0, 1/2)$, $f(x) = 1$ on $[1/2, 1)$, $f(x) = -1$ on $[-1/2, 0)$. Each step is drawn as a horizontal segment, with the left endpoint filled and the right endpoint open.

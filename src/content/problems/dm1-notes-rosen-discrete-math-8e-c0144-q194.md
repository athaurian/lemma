---
id: dm1-notes-rosen-discrete-math-8e-c0144-q194
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 68
question_label: '68'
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
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q193
- dm1-notes-rosen-discrete-math-8e-c0144-q192
- dm1-notes-rosen-discrete-math-8e-c0144-q191
- dm1-notes-rosen-discrete-math-8e-c0144-q190
---

## Problem

68. Draw the graph of the function $f(x) = \lceil x \rceil + \lfloor x/2 \rfloor$ from $\mathbb{R}$ to $\mathbb{R}$.

## Hint

Split at integers: $\lceil x \rceil = k$ on $(k-1, k]$. Within that interval $\lfloor x/2 \rfloor$ changes when $x/2$ crosses an integer, i.e. at even integers.

## Solution

On $(k-1, k]$ (with $k$ an integer), $\lceil x \rceil = k$, so $f(x) = k + \lfloor x/2 \rfloor$. The graph is a staircase with jumps at every integer (from $\lceil x \rceil$) and at every even integer (from $\lfloor x/2 \rfloor$). For instance, on $(0, 1]$: $\lceil x \rceil = 1$ and $\lfloor x/2 \rfloor = 0$, so $f = 1$; on $(-1, 0)$: $\lceil x \rceil = 0$ and $\lfloor x/2 \rfloor = -1$, so $f = -1$; and $f(0) = 0$. Each piece is a horizontal segment, left-open and right-closed because of the ceiling.

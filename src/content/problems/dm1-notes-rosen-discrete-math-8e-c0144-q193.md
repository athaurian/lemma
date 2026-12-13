---
id: dm1-notes-rosen-discrete-math-8e-c0144-q193
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 67
question_label: '67'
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
- dm1-notes-rosen-discrete-math-8e-c0144-q192
- dm1-notes-rosen-discrete-math-8e-c0144-q191
- dm1-notes-rosen-discrete-math-8e-c0144-q190
---

## Problem

67. Draw the graph of the function $f(x) = \lfloor x \rfloor + \lfloor x/2 \rfloor$ from $\mathbb{R}$ to $\mathbb{R}$.

## Hint

On an interval $[k, k+1)$ both floors are constant ($\lfloor x \rfloor = k$, $\lfloor x/2 \rfloor = \lfloor k/2 \rfloor$), so the graph is a staircase with jumps only at integers.

## Solution

For $x \in [k, k+1)$ (with $k$ an integer), $f(x) = k + \lfloor k/2 \rfloor$ is constant. So the graph is a staircase jumping at every integer $k$, where the step height increases by 1 at even $k$ and by 2 at odd $k$ (e.g. $k = 0 \to 0$, $k=1 \to 1$, $k=2 \to 3$, $k=3 \to 4$, $k=4 \to 6$). Each step is a horizontal segment on $[k, k+1)$ with a filled left and open right endpoint.

---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q128"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 2
question_label: "2"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 184)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. Determine whether $f$ is a function from $\mathbb{Z}$ to $\mathbb{R}$ if

a) $f(n) = \pm n$. $\quad$ b) $f(n) = \sqrt{n^2 + 1}$. $\quad$ c) $f(n) = 1/(n^2 - 4)$.

## Hint

Check every integer input for a unique real output. For (a) consider two outputs, for (c) consider which integers make the denominator zero.

## Solution

a) Not a function: for $n \ne 0$ both $n$ and $-n$ are assigned (and they are distinct).

b) A function: $n^2 + 1 \ge 1 > 0$, so the square root is a well-defined positive real for every integer $n$.

c) Not a function from $\mathbb{Z}$: the expression is undefined at $n = 2$ and $n = -2$ (division by zero). It is a function on $\mathbb{Z} - \{-2, 2\}$.

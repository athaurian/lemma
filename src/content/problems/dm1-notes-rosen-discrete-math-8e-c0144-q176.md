---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q176"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 50
question_label: "50"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q176.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

50. Show that if $x$ is a real number, then $\lceil x \rceil - \lfloor x \rfloor = 1$ if $x$ is not an integer and $\lceil x \rceil - \lfloor x \rfloor = 0$ if $x$ is an integer.

## Hint

If $x$ is an integer, both brackets equal $x$. Otherwise $\lfloor x \rfloor$ and $\lceil x \rceil$ are consecutive integers with $x$ strictly between them.

## Solution

If $x \in \mathbb{Z}$, then $\lfloor x \rfloor = \lceil x \rceil = x$, so the difference is 0.

If $x \notin \mathbb{Z}$, write $k = \lfloor x \rfloor$, so $k < x < k + 1$. There is no integer strictly between $k$ and $k+1$, so the smallest integer $\ge x$ is $k + 1 = \lceil x \rceil$. Hence the difference is $(k + 1) - k = 1$.

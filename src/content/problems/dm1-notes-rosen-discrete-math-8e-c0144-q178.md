---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q178"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 52
question_label: "52"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

52. Show that if $x$ is a real number and $m$ is an integer, then $\lceil x + m \rceil = \lceil x \rceil + m$.

## Hint

Show two inequalities: $\lceil x \rceil + m$ is an integer $\ge x + m$, so it is at least the smallest such; and $\lceil x + m \rceil - m$ is an integer $\ge x$.

## Solution

Let $k = \lceil x \rceil$, so $k - 1 < x \le k$.

Upper bound: $x + m \le k + m$ and $k + m$ is an integer, so $\lceil x + m \rceil \le k + m$.

Lower bound: $k + m - 1 < x + m$, so $\lceil x + m \rceil \ge k + m$ (the smallest integer $\ge x+m$ is greater than $x+m-1$).

Hence $\lceil x + m \rceil = k + m = \lceil x \rceil + m$.

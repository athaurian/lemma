---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q177"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 51
question_label: "51"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

51. Show that if $x$ is a real number, then $x - 1 < \lfloor x \rfloor \le x \le \lceil x \rceil < x + 1$.

## Hint

Use the defining properties: $\lfloor x \rfloor$ is the largest integer $\le x$ and $\lceil x \rceil$ is the smallest integer $\ge x$.

## Solution

By definition $\lfloor x \rfloor \le x$ and $\lceil x \rceil \ge x$, giving the middle inequalities.

Since $\lfloor x \rfloor$ is the largest integer $\le x$, the integer $\lfloor x \rfloor + 1$ is not $\le x$, i.e. $\lfloor x \rfloor + 1 > x$, so $\lfloor x \rfloor > x - 1$.

Since $\lceil x \rceil$ is the smallest integer $\ge x$, the integer $\lceil x \rceil - 1$ is not $\ge x$, i.e. $\lceil x \rceil - 1 < x$, so $\lceil x \rceil < x + 1$.

Chaining: $x - 1 < \lfloor x \rfloor \le x \le \lceil x \rceil < x + 1$.

---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q167"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 41
question_label: "41"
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

41. Show that the function $f(x) = ax + b$ from $\mathbb{R}$ to $\mathbb{R}$, where $a$ and $b$ are constants with $a \ne 0$ is invertible, and find the inverse of $f$.

## Hint

Show that $f$ is one-to-one and onto, then solve $y = ax + b$ for $x$.

## Solution

One-to-one: if $ax + b = ay + b$ then $ax = ay$, and since $a \ne 0$, $x = y$. Onto: for any $y \in \mathbb{R}$, $x = (y - b)/a$ satisfies $f(x) = y$.

Hence $f$ is a bijection and is invertible, with inverse $f^{-1}(y) = \boxed{(y - b)/a}$.

---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q204"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 78
question_label: "78"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

78. Let $x$ be a real number. Show that $\lfloor 3x \rfloor = \lfloor x \rfloor + \lfloor x + \frac{1}{3} \rfloor + \lfloor x + \frac{2}{3} \rfloor$.

## Hint

Write $x = n + r$ with $n = \lfloor x \rfloor$ and $r \in [0, 1)$, then split into the cases $r < 1/3$, $1/3 \le r < 2/3$, $r \ge 2/3$.

## Solution

Write $x = n + r$ with $n = \lfloor x \rfloor \in \mathbb{Z}$ and $r \in [0, 1)$.

Left side: $\lfloor 3x \rfloor = 3n + \lfloor 3r \rfloor$.
Right side: $n + (n + \lfloor r + 1/3 \rfloor) + (n + \lfloor r + 2/3 \rfloor) = 3n + \lfloor r + 1/3 \rfloor + \lfloor r + 2/3 \rfloor$.

Check by cases:
- $0 \le r < 1/3$: $\lfloor 3r \rfloor = 0$, and both shifted floors are 0.
- $1/3 \le r < 2/3$: $\lfloor 3r \rfloor = 1$, $\lfloor r + 1/3 \rfloor = 1$, $\lfloor r + 2/3 \rfloor = 0$.
- $2/3 \le r < 1$: $\lfloor 3r \rfloor = 2$, $\lfloor r + 1/3 \rfloor = 1$, $\lfloor r + 2/3 \rfloor = 1$.

In each case both sides are equal, so the identity holds for every real $x$.

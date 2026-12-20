---
id: "alin-notes-1-a-sistem-persamaan-linear-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 4
question_label: "Contoh"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 16)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh

$$\begin{aligned} x + y &= 3 \\ 2x + 2y &= 6 \end{aligned}$$

## Hint

Compare the two equations. If one is a multiple of the other, both describe the same line.

## Solution

The second equation is twice the first: $2x + 2y = 2(x + y) = 2 \cdot 3 = 6$. Dividing it by $2$ returns $x + y = 3$, so the two equations are the same constraint.

Every pair with $y = 3 - x$ satisfies both equations, for example $(0, 3)$, $(1, 2)$, and $(3, 0)$. The solution set is

$$\{(x, y) \mid x = t, \ y = 3 - t, \ t \in \mathbb{R}\}.$$

The system is consistent with infinitely many solutions.

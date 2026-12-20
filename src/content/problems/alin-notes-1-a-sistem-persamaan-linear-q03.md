---
id: "alin-notes-1-a-sistem-persamaan-linear-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 3
question_label: "Contoh"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 15)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh

$$\begin{aligned} x + y &= 3 \\ 2x - y &= 0 \end{aligned}$$

## Hint

Solve one equation for one unknown, substitute it into the other equation, then check the pair in both equations.

## Solution

From $x + y = 3$ we get $y = 3 - x$. Substitute into $2x - y = 0$:

$$2x - (3 - x) = 0 \implies 3x - 3 = 0 \implies x = 1.$$

Then $y = 3 - 1 = 2$. The solution is $x = 1$, $y = 2$, written as $(1, 2)$.

Check: $1 + 2 = 3$ and $2(1) - 2 = 0$, so both equations hold.

The slide also checks $(0, 2)$. It is not a solution, since $0 + 2 = 2 \neq 3$.

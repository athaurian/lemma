---
id: "alin-notes-1-a-sistem-persamaan-linear-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 6
question_label: "Metode 1. Eliminasi-Substitusi"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q06.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 20)"
rubric_files: []
has_diagram: false
---

## Problem

Metode 1. Eliminasi-Substitusi

Diberikan SPL

$$\begin{aligned} 2x + 2y &= 10 \quad (1) \\ x + 2y &= 7 \quad (2) \end{aligned}$$

## Hint

Eliminate one unknown by adding a suitable multiple of one equation to the other, then substitute the value you find back into either equation.

## Solution

**Eliminasi.** Multiply equation $(2)$ by $-2$ and add it to equation $(1)$:

$$\begin{aligned} 2x + 2y &= 10 \\ -2x - 4y &= -14 \\ \hline -2y &= -4 \end{aligned}$$

So $y = 2$.

**Substitusi.** Substitute $y = 2$ into equation $(1)$:

$$2x + 2(2) = 10 \implies 2x = 10 - 4 = 6 \implies x = 3.$$

The solution is $(x, y) = (3, 2)$.

The operations used are multiplying an equation by a nonzero constant, adding a multiple of one equation to another, and substituting a known value. Adding two equations replaces them by a single combined equation, it does not delete information, because the original pair can be recovered.

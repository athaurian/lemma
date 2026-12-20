---
id: "alin-npc-lk-01-q06"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 6
question_label: "6"
points: 6
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-01-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Berikan masing-masing satu contoh SPL homogen *over-determined*:

a. mempunyai tepat satu solusi
b. mempunyai tak hingga banyak solusi
c. tidak konsisten

## Hint

An over-determined system has more equations than unknowns. A homogeneous system has the zero vector as a solution, which settles part c.

## Solution

An over-determined system has more equations than unknowns, and a homogeneous system has right-hand side zero, so it is always consistent because $x = 0$ solves it.

a. Exactly one solution, the trivial one. Take three equations in two unknowns:

$$\begin{cases} x + y = 0 \\ x - y = 0 \\ 2x + y = 0 \end{cases}$$

The first two equations give $x = y = 0$, and $(0, 0)$ satisfies the third. The coefficient matrix has rank $2$, equal to the number of unknowns, so the only solution is $(0, 0)$.

b. Infinitely many solutions. Take three equations in two unknowns that are all multiples of one equation:

$$\begin{cases} x + y = 0 \\ 2x + 2y = 0 \\ 3x + 3y = 0 \end{cases}$$

The rank is $1 < 2$, so $y = t$ is free and $x = -t$. Every $(x, y) = (-t, t)$ with $t \in \mathbb{R}$ is a solution.

c. No example exists. A homogeneous system $Ax = 0$ always has the trivial solution $x = 0$, so it is always consistent, over-determined or not.

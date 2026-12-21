---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 20
question_label: "Post-test"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 54)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "A homogeneous system is always consistent, so the requested inconsistent homogeneous over-determined example cannot exist. The solution explains this instead."
---

## Problem

Post-test.

Jawablah pertanyaan berikut ini.

Berikan masing-masing satu contoh spl tidak homogen over-determined yang:

a. memiliki tepat 1 solusi
b. tidak memiliki solusi
c. memiliki tak hingga banyak solusi

Berikan masing-masing satu contoh spl homogen over-determined yang:

a. memiliki tepat 1 solusi
b. memiliki tak hingga banyak solusi
c. tidak konsisten

## Hint

An over-determined system has more equations than unknowns. For the homogeneous case, remember that the zero vector always solves the system, so only the number of free variables can vary.

## Solution

Let $A$ be $m \times n$ with $m > n$.

Non-homogeneous, $A\mathbf{x} = \mathbf{b}$:

a. Exactly one solution:
$$\begin{aligned} x + y &= 2 \\ x - y &= 0 \\ x + 2y &= 3 \end{aligned}$$
gives $(x, y) = (1, 1)$. The coefficient matrix has rank 2, so the solution is unique.

b. No solution:
$$\begin{aligned} x + y &= 1 \\ x + y &= 2 \\ x - y &= 0 \end{aligned}$$
The first two equations contradict each other.

c. Infinitely many solutions:
$$\begin{aligned} x + y &= 1 \\ 2x + 2y &= 2 \\ 3x + 3y &= 3 \end{aligned}$$
Every equation reduces to $x + y = 1$, with $(x, y) = (1 - t,\ t)$.

Homogeneous, $A\mathbf{x} = \mathbf{0}$:

a. Exactly one solution (the trivial one):
$$\begin{aligned} x + y &= 0 \\ x - y &= 0 \\ 2x + y &= 0 \end{aligned}$$
The first two equations force $x = y = 0$.

b. Infinitely many solutions:
$$\begin{aligned} x + y &= 0 \\ 2x + 2y &= 0 \\ 3x + 3y &= 0 \end{aligned}$$
with $(x, y) = (t,\ -t)$.

c. Impossible. Every homogeneous system is consistent because $\mathbf{x} = \mathbf{0}$ is a solution.

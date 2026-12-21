---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 22
question_label: "Post-test"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 61)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "A homogeneous over-determined system is always consistent, so the requested inconsistent example cannot exist. The solution explains this instead of inventing one."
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

An over-determined system has more equations than unknowns. Extra equations can add a contradiction, but they can also be redundant. For the homogeneous case remember that the trivial solution always exists.

## Solution

Let $A$ be $m \times n$ with $m > n$.

Non-homogeneous, $A\mathbf{x} = \mathbf{b}$:

a. Exactly one solution:
$$\begin{aligned} x + y &= 3 \\ x - y &= 1 \\ 2x + y &= 5 \end{aligned}$$
The first two equations give $x = 2$, $y = 1$, and the third is then $5 = 5$. The unique solution is $(2, 1)$.

b. No solution:
$$\begin{aligned} x &= 1 \\ x &= 2 \end{aligned}$$
This is two equations in one unknown, and the two rows contradict each other.

c. Infinitely many solutions:
$$\begin{aligned} x + y &= 1 \\ 2x + 2y &= 2 \\ 3x + 3y &= 3 \end{aligned}$$
All three equations reduce to $x + y = 1$, so $(x, y) = (1 - t,\ t)$.

Homogeneous, $A\mathbf{x} = \mathbf{0}$:

a. Exactly one solution:
$$\begin{aligned} x + y &= 0 \\ x - y &= 0 \\ 2x + y &= 0 \end{aligned}$$
The first two give $x = y = 0$, and the third is then satisfied. The only solution is the trivial one, $(0, 0)$.

b. Infinitely many solutions:
$$\begin{aligned} x + y &= 0 \\ 2x + 2y &= 0 \end{aligned}$$
Both equations say $x + y = 0$, so $(x, y) = (t,\ -t)$.

c. Inconsistent: impossible. A homogeneous system always has the trivial solution $\mathbf{x} = \mathbf{0}$, so it is consistent no matter how many equations it has.

---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 21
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 60)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Several requested examples cannot exist. An under-determined homogeneous system always has a free parameter, so it can never have exactly one solution, and a homogeneous system is never inconsistent. The solution explains this instead of inventing impossible examples."
---

## Problem

Post-test.

Jawablah pertanyaan berikut ini.

Berikan masing-masing satu contoh spl tidak homogen under-determined yang:

a. memiliki tepat 1 solusi
b. memiliki tak hingga banyak solusi
c. tidak konsisten

Berikan masing-masing satu contoh spl homogen under-determined yang:

a. memiliki tepat 1 solusi
b. memiliki tak hingga banyak solusi
c. tidak konsisten

## Hint

An under-determined system has more unknowns than equations, so its coefficient matrix has more columns than rows. Compare the rank with the number of unknowns before trying to write an example, and remember that a homogeneous system always has the trivial solution.

## Solution

Let $A$ be $m \times n$ with $m < n$.

Non-homogeneous, $A\mathbf{x} = \mathbf{b}$:

a. Impossible. If the system is consistent then $\operatorname{rank}(A) \le m < n$, so there are $n - \operatorname{rank}(A) \ge 1$ free variables and infinitely many solutions. There is no consistent under-determined system with exactly one solution.

b. Example: $x + y = 1$. Then $(x, y) = (1 - t,\ t)$ for every $t \in \mathbb{R}$.

c. Example:
$$\begin{aligned} x + y + z &= 1 \\ x + y + z &= 2 \end{aligned}$$
The two equations contradict each other, so the system is inconsistent.

Homogeneous, $A\mathbf{x} = \mathbf{0}$:

a. Impossible. Since $\mathbf{x} = \mathbf{0}$ always solves the system and $m < n$ guarantees a free variable, nontrivial solutions exist as well.

b. Example: $x + y = 0$, with $(x, y) = (t,\ -t)$ for every $t \in \mathbb{R}$.

c. Impossible. Every homogeneous system is consistent because $\mathbf{x} = \mathbf{0}$ is a solution.

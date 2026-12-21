---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 17
question_label: "Post-test 1"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 62)"
rubric_files: []
has_diagram: false
---

## Problem

Post-test

Jawablah pertanyaan berikut ini:

Berikan masing-masing satu contoh spl tidak homogen under-determined yang:

a. memiliki tepat 1 solusi
b. memiliki tak hingga banyak solusi
c. tidak konsisten

Berikan masing-masing satu contoh spl homogen under-determined yang:

a. memiliki tepat 1 solusi
b. memiliki tak hingga banyak solusi
c. tidak konsisten

## Hint

Under-determined means more unknowns than equations. Count how many free parameters a consistent system must then have, and remember that a homogeneous system always has the trivial solution.

## Solution

Non-homogeneous under-determined ($m < n$):

a. Impossible. If the system is consistent, $\operatorname{rank}(A) \le m < n$, so at least one free parameter remains and the solution set is infinite. No example with exactly one solution exists.

b. Example: $x + y + z = 1$ (one equation, three unknowns), with $x = 1 - s - t$, $y = s$, $z = t$.

c. Example: $x + y + z = 1$ and $x + y + z = 2$. Subtracting the equations gives $0 = 1$.

Homogeneous under-determined ($m < n$):

a. Impossible. The trivial solution always exists, and with $m < n$ there is also a free parameter, so the system never has exactly one solution.

b. Example: $x + y + z = 0$, with $x = -s - t$, $y = s$, $z = t$.

c. Impossible. A homogeneous system always has the trivial solution $(0, \ldots, 0)$, so it is never inconsistent.

Only (b) can be realized in each group, while (a) and (c) are impossible in both.

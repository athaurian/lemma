---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 18
question_label: "Post-test 2"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 63)"
rubric_files: []
has_diagram: false
---

## Problem

Post-test

Jawablah pertanyaan berikut ini:

Berikan masing-masing satu contoh spl tidak homogen over-determined yang:

a. memiliki tepat 1 solusi
b. tidak memiliki solusi
c. memiliki tak hingga banyak solusi

Berikan masing-masing satu contoh spl homogen over-determined yang:

a. memiliki tepat 1 solusi
b. memiliki tak hingga banyak solusi
c. tidak konsisten

## Hint

Over-determined means more equations than unknowns. Extra equations can agree with the first ones (unique or infinite) or contradict them (inconsistent), but a homogeneous system always has the trivial solution.

## Solution

Non-homogeneous over-determined ($m > n$), all with two unknowns:

a. $x + y = 3$, $x - y = 1$, $2x + y = 5$. The first two give $(2, 1)$ and the third holds for it, so there is exactly one solution.

b. $x + y = 3$, $x - y = 1$, $x = 5$. The first two force $x = 2$, contradicting $x = 5$, so there is no solution.

c. $x + y = 2$, $2x + 2y = 4$, $3x + 3y = 6$. All equations reduce to $x + y = 2$, so there are infinitely many solutions.

Homogeneous over-determined ($m > n$):

a. $x + y = 0$, $x - y = 0$, $x = 0$. Only $(0, 0)$ works, so there is exactly one solution, the trivial one.

b. $x + y = 0$, $2x + 2y = 0$, $3x + 3y = 0$. All reduce to $x + y = 0$, so there are infinitely many solutions.

c. Impossible. A homogeneous system always has the trivial solution, so it is never inconsistent.

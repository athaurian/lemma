---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 14
question_label: "Post-test 2"
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 54)"
rubric_files: []
has_diagram: false
---

## Problem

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

An over-determined spl has more equations than unknowns. Extra equations can agree (unique or infinite) or contradict (inconsistent), but the homogeneous case always has the trivial solution.

## Solution

Non-homogeneous over-determined ($m > n$), all with two unknowns:

a. $x + y = 2$, $x - y = 0$, $2x = 2$. The first two give $(1, 1)$ and the third holds for it, so there is exactly one solution.
b. $x + y = 2$, $x - y = 0$, $x = 5$. The first two force $x = 1$, contradicting $x = 5$, so there is no solution.
c. $x + y = 1$, $2x + 2y = 2$, $3x + 3y = 3$. All equations reduce to $x + y = 1$, so there are infinitely many solutions.

Homogeneous over-determined ($m > n$):

a. $x + y = 0$, $x - y = 0$, $x = 0$. Only $(0, 0)$ works, so there is exactly one solution (the trivial one).
b. $x + y = 0$, $2x + 2y = 0$, $3x + 3y = 0$. All reduce to $x + y = 0$, so there are infinitely many solutions.
c. Impossible. A homogeneous system always has the trivial solution, so it is never inconsistent.
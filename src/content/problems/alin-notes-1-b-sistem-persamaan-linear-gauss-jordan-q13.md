---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 13
question_label: "Post-test 1"
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 53)"
rubric_files: []
has_diagram: false
---

## Problem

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

An under-determined spl has more unknowns than equations. Count how many free parameters a consistent system can possibly avoid.

## Solution

Non-homogeneous under-determined ($m < n$):

a. Impossible. If the system is consistent, $\operatorname{rank}(A) \le m < n$, so at least one free parameter remains and the solution set is infinite. No example with exactly one solution exists.
b. Example: $x + y + z = 1$ (one equation, three unknowns), with $x = 1 - s - t$, $y = s$, $z = t$.
c. Example: $x + y + z = 1$ and $x + y + z = 2$. Subtracting the equations gives $0 = 1$.

Homogeneous under-determined ($m < n$):

a. Impossible, for the same rank reason. A homogeneous system always has the trivial solution, and with $m < n$ it also has a free parameter, so it never has exactly one solution.
b. Example: $x + y + z = 0$, with $x = -s - t$, $y = s$, $z = t$.
c. Impossible. A homogeneous system always has the trivial solution $(0, \ldots, 0)$, so it is never inconsistent.

So only (b) can be realized in each group, and (a) and (c) are impossible in both.
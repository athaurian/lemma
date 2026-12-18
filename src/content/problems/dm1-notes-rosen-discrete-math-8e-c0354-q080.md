---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q080"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 80
question_label: "80"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove or disprove that all checkerboards of these shapes can be completely covered using right triominoes whenever $n$ is a positive integer.

a) $3 \times 2^n$   b) $6 \times 2^n$   c) $3 \times 3^n$   d) $6^n \times 6^n$

## Hint

A $3 \times 2$ rectangle is two triominoes, and a $6 \times 6$ square splits into six of them. Check $3 \times 3$ with the parity coloring: color rows and columns alternately and every $L$ covers at most one of the four corners of a $2 \times 2$ parity class.

## Solution

**a) True.** The $3 \times 2$ rectangle is tiled by $\{(1,1),(1,2),(2,1)\}$ and $\{(2,2),(3,1),(3,2)\}$. A $3 \times 2^n$ board is $2^{n-1}$ such blocks side by side.

**b) True.** $6 \times 2^n$ is $3 \times 2^n$ stacked twice, hence tileable by (a).

**c) False.** A $3 \times 3$ board ($n = 1$) cannot be tiled: color cell $(r,c)$ by the parities of $r$ and $c$. The four cells with $r$ and $c$ both odd form a set in which every $2 \times 2$ block - and hence every right triomino - contains at most one cell. Three triominoes could cover at most $3$ of these four cells, so the $3 \times 3$ board is impossible.

**d) True.** The $6 \times 6$ board is six $3 \times 2$ blocks. A $6^n \times 6^n$ board is a grid of $6 \times 6$ blocks, each tileable, so it is tileable for every $n$.

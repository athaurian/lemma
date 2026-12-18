---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q114"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 29
question_label: "29"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

What is wrong with this "proof" by strong induction?

**"Theorem"** For every nonnegative integer $n$, $5n = 0$.

**Basis Step:** $5 \cdot 0 = 0$.

**Inductive Step:** Suppose that $5j = 0$ for all nonnegative integers $j$ with $0 \le j \le k$. Write $k+1 = i+j$, where $i$ and $j$ are natural numbers less than $k+1$. By the inductive hypothesis, $5(k+1) = 5(i+j) = 5i + 5j = 0 + 0 = 0$.

## Hint

Check the smallest value $k+1$ where the decomposition $k+1 = i+j$ is used.

## Solution

The flaw is in the decomposition $k+1 = i+j$ with $i$ and $j$ natural numbers less than $k+1$. For $k = 0$ we have $k+1 = 1$, and $1$ cannot be written as a sum of two natural numbers both less than $1$ (whether $0$ counts as natural or not: the only candidates are $0 + 0$ or $0 + 1$, which are $0$ or $1$ with one summand not less than $1$). The inductive step from $k = 0$ to $k = 1$ therefore fails, so the induction never reaches $n = 1$ (where the statement is already false).

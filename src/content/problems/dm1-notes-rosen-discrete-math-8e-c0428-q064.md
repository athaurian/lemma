---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q064"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 64
question_label: "6.1 Exercise 64"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q064.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $p$ and $q$ are prime numbers and that $n = pq$. Use the principle of inclusion-exclusion to find the number of positive integers not exceeding $n$ that are relatively prime to $n$.

## Hint

Among $1, \ldots, n$ exclude the multiples of $p$ and the multiples of $q$.

## Solution

There are $n = pq$ positive integers not exceeding $n$. Of these, $q$ are multiples of $p$ and $p$ are multiples of $q$, while $1$ (namely $n$ itself) is a multiple of both. By inclusion-exclusion the number relatively prime to $n$ is
$$pq - q - p + 1 = \boxed{(p-1)(q-1)}.$$

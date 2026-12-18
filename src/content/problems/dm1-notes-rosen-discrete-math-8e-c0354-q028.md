---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q028"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that $n^2 - 7n + 12$ is nonnegative whenever $n$ is an integer with $n \ge 3$.

## Hint

Factor $n^2 - 7n + 12 = (n-3)(n-4)$, or induct and note the difference between consecutive values is $2n - 6 \ge 0$.

## Solution

Write $n^2 - 7n + 12 = (n-3)(n-4)$. For $n \ge 4$ both factors are nonnegative, and for $n = 3$ the expression is $0$. Hence it is nonnegative for every integer $n \ge 3$.

Inductively: the basis $n = 3$ gives $0 \ge 0$, and if $k^2 - 7k + 12 \ge 0$ for some $k \ge 3$, then
$$(k+1)^2 - 7(k+1) + 12 = (k^2 - 7k + 12) + (2k - 6),$$
where $2k - 6 \ge 0$ for $k \ge 3$, so the property passes from $k$ to $k+1$.

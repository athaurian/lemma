---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q46"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 46
question_label: "5.4 #28"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "strong-induction"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q46.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

28. How many additions are used by the recursive and iterative algorithms given in Algorithms 7 and 8, respectively, to find the Fibonacci number $f_7$?

## Hint

The recursive algorithm recomputes subproblems, while the iterative one performs one addition per loop pass.

## Solution

The Fibonacci numbers are $f_0 = 0$, $f_1 = 1$, $f_2 = 1$, $f_3 = 2$, $f_4 = 3$, $f_5 = 5$, $f_6 = 8$, $f_7 = 13$.

**Recursive algorithm (Algorithm 7).** Computing $f_n$ recursively needs $f_{n+1} - 1$ additions, because each addition corresponds to a node of the recursion tree with two nonbasis children. For $n = 7$ this is $f_8 - 1 = 21 - 1 = \boxed{20}$ additions.

**Iterative algorithm (Algorithm 8).** The loop runs from $i = 1$ to $n-1$, one addition per pass, so $7 - 1 = \boxed{6}$ additions.

So the recursive algorithm uses 20 additions and the iterative one uses 6.

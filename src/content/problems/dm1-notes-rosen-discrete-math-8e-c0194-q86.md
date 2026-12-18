---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q86"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 86
question_label: "2.5 #38"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Show that the set of functions from the positive integers to the set $\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}$ is uncountable. [Hint: First set up a one-to-one correspondence between the set of real numbers between 0 and 1 and a subset of these functions. Do this by associating to the real number $0.d_1d_2\dots d_n\dots$ the function $f$ with $f(n) = d_n$.]

## Hint

Each real in $[0,1]$ determines a digit sequence, hence a function $\mathbb{Z}^+ \to \{0,\dots,9\}$. Choose the decimal expansion that does not end in all 9s so that the assignment is one-to-one, and use that $[0,1]$ is uncountable.

## Solution

Let $D$ be the set of functions $f: \mathbb{Z}^+ \to \{0,1,\dots,9\}$. Define $\Phi: [0,1] \to D$ by letting $\Phi(x)$ be the digit sequence of the unique decimal expansion of $x$ that does not end in an infinite string of 9s: $\Phi(x)(n) = d_n$ where $x = 0.d_1d_2\dots$.

$\Phi$ is one-to-one: if $x \ne y$, their canonical expansions differ in some digit (a decimal expansion determines its real, so equal digit sequences would give $x = y$).

The interval $[0,1]$ is uncountable (for instance $[0,1]$ has the same cardinality as $\mathbb{R}$ by Exercises 33 and 34). Since $[0,1]$ injects into $D$, the set $D$ is uncountable.

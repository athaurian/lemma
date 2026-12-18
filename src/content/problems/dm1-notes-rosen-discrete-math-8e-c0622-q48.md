---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q48"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 48
question_label: "48"
points: null
language: "en"
topics:
  - "counting-rules"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q48.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
---

## Problem

48. Let $S$ be a set with $n$ elements and let $a$ and $b$ be distinct elements of $S$. How many relations $R$ are there on $S$ such that

    a) $(a, b) \in R$? b) $(a, b) \notin R$?

    c) no ordered pair in $R$ has $a$ as its first element?

    d) at least one ordered pair in $R$ has $a$ as its first element?

    e) no ordered pair in $R$ has $a$ as its first element or $b$ as its second element?

    f) at least one ordered pair in $R$ either has $a$ as its first element or has $b$ as its second element?

## Hint

There are $n^2$ possible pairs in $S \times S$. Count the pairs excluded by each condition and use $2^{n^2 - k}$ for "these $k$ pairs are forbidden", or subtract from $2^{n^2}$ for "at least one".

## Solution

There are $n^2$ pairs in $S \times S$.

a) $(a, b)$ is forced: $\boxed{2^{n^2 - 1}}$.

b) $(a, b)$ is forbidden: $\boxed{2^{n^2 - 1}}$.

c) The $n$ pairs with first element $a$ are forbidden: $\boxed{2^{n^2 - n}}$.

d) Complement of c): $\boxed{2^{n^2} - 2^{n^2 - n}}$.

e) Forbidden pairs are those with first element $a$ ($n$ pairs) or second element $b$ ($n$ pairs), with $(a, b)$ counted twice, so $2n - 1$ pairs are forbidden: $2^{n^2 - (2n - 1)} = \boxed{2^{(n-1)^2}}$.

f) Complement of e): $\boxed{2^{n^2} - 2^{(n-1)^2}}$.

For example with $n = 2$ and $S = \{a, b\}$: a) $8$, c) $4$, e) $2$.

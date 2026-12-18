---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q125"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 47
question_label: "6.2 Exercise 47"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 451)"
rubric_files: []
has_diagram: false
---

## Problem

Let $x$ be an irrational number. Show that for some positive integer $j$ not exceeding the positive integer $n$, the absolute value of the difference between $jx$ and the nearest integer to $jx$ is less than $1/n$.

## Hint

Look at the fractional parts of $0, x, 2x, \ldots, nx$ and split $[0,1)$ into $n$ intervals of length $1/n$.

## Solution

Let $\{kx\}$ denote the fractional part of $kx$ for $k = 0, 1, \ldots, n$. These are $n+1$ distinct numbers in $[0, 1)$ (distinct because $x$ is irrational). Split $[0,1)$ into the $n$ intervals $[0, 1/n), [1/n, 2/n), \ldots, [(n-1)/n, 1)$. Two of the $n+1$ fractional parts, say for $i < j$, lie in the same interval, so
$$|\{jx\} - \{ix\}| < \frac{1}{n}.$$
But $\{jx\} - \{ix\}$ differs from $(j-i)x$ by an integer, so with $j' = j - i \in \{1, \ldots, n\}$ the distance from $j'x$ to the nearest integer is less than $1/n$.

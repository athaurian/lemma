---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q41"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 41
question_label: "41"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
---

## Problem

41. Let $R$ be the relation on the set of people with doctorates such that $(a, b) \in R$ if and only if $a$ was the thesis advisor of $b$. When is an ordered pair $(a, b)$ in $R^2$? When is an ordered pair $(a, b)$ in $R^n$, when $n$ is a positive integer? (Assume that every person with a doctorate has a thesis advisor.)

## Hint

Compose the advisor chain. $R^2$ means "advisor of an advisor".

## Solution

$R^2$: $(a, b) \in R^2$ iff there is a person $c$ with $(a, c) \in R$ and $(c, b) \in R$, that is, $a$ was the thesis advisor of $c$ and $c$ was the thesis advisor of $b$. So $(a, b) \in R^2$ exactly when $a$ is the thesis advisor of $b$'s thesis advisor (an "academic grandparent").

$R^n$: $(a, b) \in R^n$ iff there is a chain of $n$ advisor links $x_0 = a, x_1, \dots, x_n = b$ with $x_{i-1}$ the thesis advisor of $x_i$ for $i = 1, \dots, n$. That is, $a$ is the $n$-th generation academic ancestor of $b$ in the advisor lineage. The assumption that every doctorate holder has an advisor guarantees that the chain can be continued backwards as far as needed.

For $n = 1$ this is $R$ itself.

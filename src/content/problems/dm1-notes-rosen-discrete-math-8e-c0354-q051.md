---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q051"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 51
question_label: "51"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 352)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

What is wrong with this "proof"?

**"Theorem"** For every positive integer $n$, if $x$ and $y$ are positive integers with $\max(x, y) = n$, then $x = y$.

**Basis Step:** Suppose that $n = 1$. If $\max(x, y) = 1$ and $x$ and $y$ are positive integers, we have $x = 1$ and $y = 1$.

**Inductive Step:** Let $k$ be a positive integer. Assume that whenever $\max(x, y) = k$ and $x$ and $y$ are positive integers, then $x = y$. Now let $\max(x, y) = k+1$, where $x$ and $y$ are positive integers. Then $\max(x-1, y-1) = k$, so by the inductive hypothesis, $x-1 = y-1$. It follows that $x = y$, completing the inductive step.

## Hint

The inductive hypothesis applies only to positive integers. What happens when $x-1 = 0$?

## Solution

The error is that $x - 1$ and $y - 1$ need not be positive integers, while the inductive hypothesis is stated only for positive integers. If, for instance, $x = 1$ and $y = 2$, then $\max(x,y) = 2 = k+1$ with $k = 1$, but $\max(x-1, y-1) = \max(0, 1) = 1$ and $x - 1 = 0$ is not positive, so the hypothesis cannot be applied. The step from $k = 1$ to $k+1 = 2$ is precisely the one that fails.

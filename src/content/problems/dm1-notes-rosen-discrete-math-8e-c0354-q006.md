---
id: dm1-notes-rosen-discrete-math-8e-c0354-q006
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 6
question_label: '6'
points: null
language: en
topics:
- mathematical-induction
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 350)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q024
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q024
- dm1-notes-rosen-discrete-math-8e-c0354-q017
- dm1-notes-rosen-discrete-math-8e-c0354-q013
---

## Problem

Prove that $1 \cdot 1! + 2 \cdot 2! + \cdots + n \cdot n! = (n+1)! - 1$ whenever $n$ is a positive integer.

## Hint

In the inductive step use $(k+1)! - 1 + (k+1)(k+1)! = (k+2)! - 1$.

## Solution

Let $P(n)$ be the identity for a positive integer $n$.

**Basis step ($n = 1$).** $1 \cdot 1! = 1$ and $2! - 1 = 1$, so $P(1)$ holds.

**Inductive step.** Assume $P(k)$ holds: $1 \cdot 1! + \cdots + k \cdot k! = (k+1)! - 1$. Then
$$1 \cdot 1! + \cdots + k \cdot k! + (k+1)(k+1)! = (k+1)! - 1 + (k+1)(k+1)! = (k+1)!(1 + k + 1) - 1 = (k+2)! - 1,$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.

---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q87"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 87
question_label: "2.5 #39"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q85
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q86
has_diagram: false
---

## Problem

We say that a function is computable if there is a computer program that finds the values of this function. Use Exercises 37 and 38 to show that there are functions that are not computable.

## Hint

There are only countably many programs but uncountably many functions, so the computable functions cannot exhaust all functions.

## Solution

Consider functions from $\mathbb{Z}^+$ to $\mathbb{Z}^+$.

The set of computable functions is countable: each computable function is computed by at least one program, and the set of programs is countable (Exercise 37). Enumerate the programs and assign to each computable function the first program in the enumeration that computes it. This assignment is one-to-one from the computable functions into a countable set, so there are only countably many computable functions.

On the other hand, the set of functions from $\mathbb{Z}^+$ to $\{0,1,\dots,9\}$ is uncountable (Exercise 38), and it is a subset of the set of functions from $\mathbb{Z}^+$ to $\mathbb{Z}^+$. Hence the set of all functions $\mathbb{Z}^+ \to \mathbb{Z}^+$ is uncountable.

An uncountable set cannot equal a countable set, so some function $\mathbb{Z}^+ \to \mathbb{Z}^+$ is not computable.

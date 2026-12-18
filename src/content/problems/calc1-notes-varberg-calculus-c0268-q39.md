---
id: "calc1-notes-varberg-calculus-c0268-q39"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

A grocer stacks oranges in a pyramidlike pile. If the bottom layer is rectangular with $10$ rows of $16$ oranges and the top layer has a single row of oranges, how many oranges are in the stack?

## Hint

Count from the top: layer $k$ has $k$ rows of $k+6$ oranges.

## Solution

The layers shrink by one row and one orange per row on each side, so counting from the top, layer $k$ has $k$ rows of $k+6$ oranges (the bottom layer is $k = 10$, with $10$ rows of $16$). The total is

$$\sum_{k=1}^{10} k(k+6) = \sum_{k=1}^{10} k^2 + 6\sum_{k=1}^{10} k = 385+6\cdot 55 = \boxed{715}.$$

## Rubric Notes

Official answer key: $715$.

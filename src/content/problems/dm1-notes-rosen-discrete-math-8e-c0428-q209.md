---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q209"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 34
question_label: "6.4 Exercise 34"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q209.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Give a combinatorial proof that $\sum_{k=1}^{n} k\binom{n}{k}^2 = n\binom{2n-1}{n-1}$. [Hint: Count in two ways the number of ways to select a committee, with $n$ members from a group of $n$ mathematics professors and $n$ computer science professors, such that the chairperson of the committee is a mathematics professor.]

## Hint

Classify committees by the number $k$ of mathematics professors on them.

## Solution

Count committees of $n$ people from $n$ mathematics and $n$ computer science professors whose chair is a mathematics professor.

Right side: choose the chair ($n$ ways), then $n-1$ other members from the remaining $2n-1$ people: $n\binom{2n-1}{n-1}$.

Left side: if the committee has $k$ mathematics professors, choose them ($\binom{n}{k}$), choose the $n-k$ computer science professors ($\binom{n}{n-k} = \binom{n}{k}$), and choose the chair among the $k$ mathematicians: $k\binom{n}{k}^2$. Summing over $k$ gives the left side.

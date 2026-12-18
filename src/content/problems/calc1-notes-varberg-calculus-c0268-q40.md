---
id: "calc1-notes-varberg-calculus-c0268-q40"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q40.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
references:
  - kind: problem
    label: Problem 39
    id: calc1-notes-varberg-calculus-c0268-q39

---

## Problem

Answer the same question in Problem 39 if the bottom layer has $50$ rows of $60$ oranges.

## Hint

Layer $k$ from the top has $k$ rows of $k+10$ oranges.

## Solution

With the bottom layer being $50$ rows of $60$, layer $k$ counted from the top has $k$ rows of $k+10$ oranges. The total is

$$\sum_{k=1}^{50} k(k+10) = \sum_{k=1}^{50} k^2 + 10\sum_{k=1}^{50} k = 42{,}925 + 12{,}750 = \boxed{55{,}675}.$$

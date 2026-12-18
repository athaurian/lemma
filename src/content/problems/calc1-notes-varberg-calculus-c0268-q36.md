---
id: "calc1-notes-varberg-calculus-c0268-q36"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
references:
  - kind: problem
    label: Problem 34
    id: calc1-notes-varberg-calculus-c0268-q34

---

## Problem

Based on your response to parts (a) and (b) of Problem 34, make a conjecture about the variance of $n$ identical numbers. Prove your conjecture.

## Hint

If all the numbers equal $c$, no number deviates from the mean.

## Solution

Conjecture: if $x_1 = x_2 = \dots = x_n = c$, then $s^2 = 0$.

Proof: the mean is $\bar{x} = \frac1n\cdot nc = c$. Every deviation is $x_i-\bar{x} = c-c = 0$, so

$$s^2 = \frac1n\sum_{i=1}^{n}(x_i-\bar{x})^2 = 0.$$

Conversely, $s^2 = 0$ forces every $(x_i-\bar{x})^2 = 0$, so all numbers are equal.

---
id: "calc1-notes-varberg-calculus-c0268-q42"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
---

## Problem

Find a nice formula for the sum

$$\frac{1}{1\cdot 2}+\frac{1}{2\cdot 3}+\frac{1}{3\cdot 4}+\dots+\frac{1}{n(n+1)}.$$

Hint: $\frac{1}{i(i+1)} = \frac1i-\frac{1}{i+1}$.

## Hint

Write each term as a difference and watch the sum telescope.

## Solution

Using the hint,

$$\sum_{i=1}^{n}\frac{1}{i(i+1)} = \sum_{i=1}^{n}\left(\frac1i-\frac{1}{i+1}\right) = 1-\frac{1}{n+1} = \boxed{\frac{n}{n+1}},$$

because all intermediate terms cancel.

---
id: "calc1-notes-varberg-calculus-c0268-q28"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 28
question_label: "28"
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
    label: Problem 25
    id: calc1-notes-varberg-calculus-c0268-q25

---

## Problem

Use a derivation like that in Problem 25 to obtain a formula for the arithmetic sum:

$$\sum_{k=0}^{n}(a+kd) = a+(a+d)+(a+2d)+\dots+(a+nd)$$

## Hint

Reverse the order of the terms and add, as in Problem 25.

## Solution

Let $S = \sum_{k=0}^{n}(a+kd)$. Reversing the order,

$$S = (a+nd)+\big(a+(n-1)d\big)+\dots+a.$$

Adding column by column, each of the $n+1$ columns equals $2a+nd$:

$$2S = (n+1)(2a+nd), \qquad S = \boxed{\frac{(n+1)(2a+nd)}{2}}.$$

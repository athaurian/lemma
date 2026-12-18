---
id: "calc1-notes-varberg-calculus-c0268-q35"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 35
question_label: "35"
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
references:
  - kind: problem
    label: Problem 33
    id: calc1-notes-varberg-calculus-c0268-q33

---

## Problem

Use the definitions in Problem 33 to show that each is true.

(a) $\displaystyle\sum_{i=1}^{n}\left(x_i-\bar{x}\right) = 0$

(b) $\displaystyle s^2 = \frac1n\left(\sum_{i=1}^{n} x_i^2\right)-\bar{x}^2$

## Hint

Expand the square in the definition of $s^2$ and use $\bar{x} = \frac1n\sum x_i$.

## Solution

(a)

$$\sum_{i=1}^{n}\left(x_i-\bar{x}\right) = \sum_{i=1}^{n} x_i - n\bar{x} = n\bar{x}-n\bar{x} = \boxed{0}.$$

(b) Expanding the square,

$$s^2 = \frac1n\sum_{i=1}^{n}\left(x_i^2-2x_i\bar{x}+\bar{x}^2\right) = \frac1n\sum_{i=1}^{n} x_i^2 - 2\bar{x}\cdot\frac1n\sum_{i=1}^{n} x_i + \bar{x}^2.$$

Since $\frac1n\sum x_i = \bar{x}$, this reduces to

$$s^2 = \frac1n\sum_{i=1}^{n} x_i^2 - 2\bar{x}^2+\bar{x}^2 = \boxed{\frac1n\sum_{i=1}^{n} x_i^2-\bar{x}^2}.$$

## Rubric Notes

Official answer key: (a) the sum equals $0$. (b) $s^2 = \frac1n\sum x_i^2-\bar{x}^2$.

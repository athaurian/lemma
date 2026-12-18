---
id: "calc1-notes-varberg-calculus-c0268-q296"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 45
question_label: "45"
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

How does $\int_{-b}^{-a} f(x)\,dx$ compare with $\int_a^b f(x)\,dx$ when $f$ is an even function? An odd function?

## Hint

Substitute $x = -u$ in the first integral.

## Solution

With $x = -u$, $dx = -du$, and $x$ from $-b$ to $-a$ corresponds to $u$ from $b$ to $a$:

$$\int_{-b}^{-a} f(x)\,dx = \int_{a}^{b} f(-u)\,du.$$

If $f$ is even, $f(-u) = f(u)$, so the two integrals are equal.

If $f$ is odd, $f(-u) = -f(u)$, so

$$\int_{-b}^{-a} f(x)\,dx = \boxed{-\int_a^b f(x)\,dx}.$$

## Rubric Notes

Official answer key: even, $\int_{-b}^{-a} f = \int_a^b f$; odd, $\int_{-b}^{-a} f = -\int_a^b f$.

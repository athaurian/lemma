---
id: "calc1-notes-varberg-calculus-c0268-q300"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 49
question_label: "49"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

If $f$ is periodic with period $p$, then

$$\int_a^{a+p} f(x)\,dx = \int_0^{p} f(x)\,dx.$$

Convince yourself that this is true by drawing a picture and then use the result to calculate $\int_1^{1+\pi}|\sin x|\,dx$.

## Hint

Shifting the interval by a full period changes nothing, and $|\sin x|$ has period $\pi$.

## Solution

The integral over any interval of length $p$ equals the integral over one period: the part of the interval beyond $a+p$ is congruent to the missing part before $a$.

Since $|\sin x|$ has period $\pi$ and $[1,1+\pi]$ has length $\pi$,

$$\int_1^{1+\pi}|\sin x|dx = \int_0^{\pi}|\sin x|dx = \boxed{2}.$$

## Rubric Notes

Official answer key: $2$.

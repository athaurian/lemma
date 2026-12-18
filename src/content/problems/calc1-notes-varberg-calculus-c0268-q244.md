---
id: "calc1-notes-varberg-calculus-c0268-q244"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 75
question_label: "75"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

First recognize the given limit as a definite integral and then evaluate that integral by the Second Fundamental Theorem of Calculus.

$$\lim_{n\to\infty}\sum_{i=1}^{n}\sin\left(\frac{\pi i}{n}\right)\frac{\pi}{n}$$

## Hint

The sum is a right-endpoint Riemann sum for $\sin x$ on $[0,\pi]$.

## Solution

$$\lim_{n\to\infty}\sum_{i=1}^{n}\sin\left(\frac{\pi i}{n}\right)\frac{\pi}{n} = \int_0^{\pi}\sin x\,dx = \left[-\cos x\right]_0^{\pi} = \boxed{2}.$$

## Rubric Notes

Official answer key: $2$.

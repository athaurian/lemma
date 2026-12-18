---
id: "calc1-notes-varberg-calculus-c0268-q196"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int\frac{x\sin\sqrt{x^2+4}}{\sqrt{x^2+4}}dx$$

## Hint

Let $u = \sqrt{x^2+4}$, so $du = \frac{x}{\sqrt{x^2+4}}dx$.

## Solution

With $u = \sqrt{x^2+4}$,

$$\int\frac{x\sin\sqrt{x^2+4}}{\sqrt{x^2+4}}dx = \int\sin u\,du = -\cos u+C = \boxed{-\cos\sqrt{x^2+4}+C}.$$

## Rubric Notes

Official answer key: $-\cos\sqrt{x^2+4}+C$.

---
id: "calc1-notes-varberg-calculus-c0268-q224"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 55
question_label: "55"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_0^{\pi}\sin x\,e^{\cos x}dx$$

## Hint

Let $u = \cos x$, so $du = -\sin x\,dx$.

## Solution

$$\int_0^{\pi}\sin x\,e^{\cos x}dx = -\int_1^{-1}e^u du = \int_{-1}^{1}e^u du = \boxed{e-\frac1e}.$$

## Rubric Notes

Official answer key: $e-e^{-1}$.

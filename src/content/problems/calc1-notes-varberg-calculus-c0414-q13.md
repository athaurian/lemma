---
id: "calc1-notes-varberg-calculus-c0414-q13"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 3
question_label: "Sample Test Problem 3"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 817, answers to odd-numbered problems)"
has_diagram: false
---

## Problem

$$\int_0^{\pi/2} e^{\cos x}\sin x\,dx$$

## Hint

Substitute $u = \cos x$, so $du = -\sin x\,dx$.

## Solution

Let $u = \cos x$, $du = -\sin x\,dx$. When $x=0$, $u=1$. When $x=\pi/2$, $u=0$. Then
$$\int_0^{\pi/2} e^{\cos x}\sin x\,dx = \int_1^0 e^u(-du) = \int_0^1 e^u\,du = \boxed{e - 1}.$$

## Rubric Notes

Official answer key: $e - 1$.

---
id: "calc1-notes-varberg-calculus-c0268-q297"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
---

## Problem

Prove (by a substitution) that

$$\int_a^b f(-x)\,dx = \int_{-b}^{-a} f(x)\,dx.$$

## Hint

Substitute $u = -x$.

## Solution

Let $u = -x$, so $dx = -du$. When $x = a$ we have $u = -a$, and when $x = b$ we have $u = -b$. Therefore

$$\int_a^b f(-x)\,dx = \int_{-a}^{-b} f(u)(-du) = \int_{-b}^{-a} f(u)\,du = \int_{-b}^{-a} f(x)\,dx.$$

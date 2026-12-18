---
id: calc1-notes-varberg-calculus-c0268-q201
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.4
paper_slug: calc1-notes-varberg-calculus-c0268-ps54
question_number: 32
question_label: '32'
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q201.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)
duplicate_of: calc1-notes-varberg-calculus-c0268-q202
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q202
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int x^6\sin\left(3x^7+9\right)3^{\cos\left(3x^7+9\right)}dx$$

## Hint

Let $u = \cos\left(3x^7+9\right)$, so $du = -21x^6\sin\left(3x^7+9\right)dx$.

## Solution

$$\int x^6\sin\left(3x^7+9\right)3^{u}dx = -\frac{1}{21}\int 3^u\,du = \boxed{-\frac{3^{\cos\left(3x^7+9\right)}}{21\ln 3}+C}.$$

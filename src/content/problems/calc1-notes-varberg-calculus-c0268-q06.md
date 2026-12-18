---
id: "calc1-notes-varberg-calculus-c0268-q06"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q06.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
---

## Problem

Find the value of the indicated sum.

$$\sum_{k=3}^{7}\frac{(-1)^k 2^k}{k+1}$$

## Hint

Since $(-1)^k 2^k = (-2)^k$, write out the five terms and add them over a common denominator.

## Solution

The five terms are

$$\frac{-8}{4}+\frac{16}{5}+\frac{-32}{6}+\frac{64}{7}+\frac{-128}{8} = -2+\frac{16}{5}-\frac{16}{3}+\frac{64}{7}-16.$$

Over the common denominator $105$: $-\frac{210}{105}+\frac{336}{105}-\frac{560}{105}+\frac{960}{105}-\frac{1680}{105} = -\frac{1154}{105}$.

So $\sum_{k=3}^{7}\frac{(-1)^k 2^k}{k+1} = \boxed{-\frac{1154}{105}}$.

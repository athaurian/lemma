---
id: "calc1-notes-varberg-calculus-c0268-q247"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 78
question_label: "78"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q247.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)"
---

## Problem

Evaluate

$$\int_{-2}^{4}\left(2\lfloor x \rfloor-3|x|\right)dx.$$

## Hint

Split into the floor part, constant on each unit interval, and the absolute-value part, a pair of triangles.

## Solution

For the floor term, on $[-2,4]$ the unit intervals have floors $-2,-1,0,1,2,3$, so

$$\int_{-2}^{4}2\lfloor x \rfloor dx = 2(-2-1+0+1+2+3) = 6.$$

For the absolute-value term,

$$\int_{-2}^{4}3|x|dx = 3\left(\int_{-2}^{0}(-x)dx+\int_0^4 x\,dx\right) = 3(2+8) = 30.$$

Therefore

$$\int_{-2}^{4}\left(2\lfloor x \rfloor-3|x|\right)dx = 6-30 = \boxed{-24}.$$

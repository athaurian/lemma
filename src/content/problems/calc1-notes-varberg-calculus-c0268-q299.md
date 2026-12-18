---
id: "calc1-notes-varberg-calculus-c0268-q299"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q299.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
---

## Problem

Calculate

$$\int_0^{4\pi}|\sin 2x|\,dx.$$

## Hint

$|\sin 2x|$ has period $\frac{\pi}{2}$, and its integral over one period is $1$.

## Solution

On each period of length $\frac{\pi}{2}$, $\int_0^{\pi/2}\sin 2x\,dx = 1$. The interval $[0,4\pi]$ contains $8$ periods, so

$$\int_0^{4\pi}|\sin 2x|dx = 8\cdot 1 = \boxed{8}.$$

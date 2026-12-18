---
id: "calc1-notes-varberg-calculus-c0268-q273"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q273.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)"
---

## Problem

Find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$$g(y) = \cos 2y,\quad [0,\pi]$$

## Hint

Compute $\frac1\pi\int_0^{\pi}\cos 2y\,dy$ and solve $\cos 2c = \bar{g}$.

## Solution

$$\frac1\pi\int_0^{\pi}\cos 2y\,dy = \frac1\pi\left[\frac{\sin 2y}{2}\right]_0^{\pi} = 0.$$

Solving $\cos 2c = 0$ on $(0,\pi)$ gives $2c = \frac{\pi}{2}$ or $\frac{3\pi}{2}$, so $c = \boxed{\frac{\pi}{4}}$ or $c = \boxed{\frac{3\pi}{4}}$.

---
id: "calc1-notes-varberg-calculus-c0268-q251"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 82
question_label: "82"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)"
---

## Problem

Give an example to show that the accumulation function $G(x) = \int_a^x f(x)\,dx$ can be continuous even if $f$ is not continuous.

## Hint

A function with a jump discontinuity is still integrable, and its accumulation function has no jump.

## Solution

Let $a = -1$ and

$$f(t) = \begin{cases} 0 & t < 0\\ 1 & t \ge 0\end{cases}$$

which is discontinuous at $t = 0$. Then

$$G(x) = \int_{-1}^{x}f(t)\,dt = \begin{cases} 0 & x < 0\\ x & x \ge 0\end{cases}$$

which is continuous everywhere, in particular at $x = 0$ where both pieces equal $0$.

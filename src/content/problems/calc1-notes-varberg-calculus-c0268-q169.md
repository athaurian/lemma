---
id: "calc1-notes-varberg-calculus-c0268-q169"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 64
question_label: "64"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 296 / book p. 291)"
---

## Problem

Suppose that $f'$ is integrable and $|f'(x)| \le M$ for all $x$. Prove that $|f(x)| \le |f(a)|+M|x-a|$ for every $a$.

## Hint

Write $f(x)-f(a)$ as the integral of $f'$ and bound it with the previous problem.

## Solution

By the Second Fundamental Theorem of Calculus,

$$f(x)-f(a) = \int_a^x f'(t)\,dt,$$

so

$$\left|f(x)-f(a)\right| = \left|\int_a^x f'(t)\,dt\right| \le M|x-a|.$$

The triangle inequality gives $|f(x)| \le |f(a)|+|f(x)-f(a)|$, hence

$$|f(x)| \le |f(a)|+M|x-a|.$$

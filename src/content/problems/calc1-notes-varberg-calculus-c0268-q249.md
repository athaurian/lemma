---
id: "calc1-notes-varberg-calculus-c0268-q249"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 80
question_label: "80"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q249.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)"
---

## Problem

Find a nice formula for

$$\int_0^b \lfloor x \rfloor\,dx,\quad b > 0.$$

## Hint

Let $n = \lfloor b \rfloor$. On each unit interval $\lfloor x \rfloor$ is constant, and the last piece has length $b-n$.

## Solution

Write $b = n+r$ with $n = \lfloor b \rfloor$ and $0 \le r < 1$. Then

$$\int_0^b \lfloor x \rfloor dx = \sum_{k=0}^{n-1}k\cdot 1 + n\cdot r = \frac{n(n-1)}{2}+n r.$$

Since $r = b-n$, this simplifies to

$$\int_0^b \lfloor x \rfloor dx = \frac{n(n-1)}{2}+n(b-n) = \boxed{nb-\frac{n(n+1)}{2}}, \quad n = \lfloor b \rfloor.$$

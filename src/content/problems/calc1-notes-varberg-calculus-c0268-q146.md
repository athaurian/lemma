---
id: "calc1-notes-varberg-calculus-c0268-q146"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)"
references:
  - kind: problem
    label: Problem 39
    id: calc1-notes-varberg-calculus-c0268-q144

---

## Problem

Show that $1 \le \int_0^1\sqrt{1+x^4}\,dx \le \frac65$. Hint: Explain why $1 \le \sqrt{1+x^4} \le 1+x^4$ for $x$ in the closed interval $[0,1]$, then use the Comparison Property (Theorem B) and the result of Problem 39d.

## Hint

Compare the integrand with $1$ and with $1+x^4$ on $[0,1]$.

## Solution

For $0 \le x \le 1$ we have $1+x^4 \ge 1$, so $\sqrt{1+x^4} \ge 1$. Also $\left(1+x^4\right)^2 = 1+2x^4+x^8 \ge 1+x^4$, so $\sqrt{1+x^4} \le 1+x^4$. By the Comparison Property,

$$\int_0^1 1\,dx \le \int_0^1\sqrt{1+x^4}\,dx \le \int_0^1\left(1+x^4\right)dx.$$

The outer integrals are $1$ and, by Problem 39d, $\frac65$.

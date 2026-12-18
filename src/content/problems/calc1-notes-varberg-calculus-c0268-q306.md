---
id: "calc1-notes-varberg-calculus-c0268-q306"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 55
question_label: "55"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
---

## Problem

Give a proof of the Mean Value Theorem for Integrals (Theorem A) that does not use the First Fundamental Theorem of Calculus. Hint: Apply the Max-Min Existence Theorem and the Intermediate Value Theorem.

## Hint

Bound the integral by the minimum and maximum of $f$, then use the Intermediate Value Theorem on $f$.

## Solution

Let $m$ and $M$ be the minimum and maximum of the continuous function $f$ on $[a,b]$, which exist by the Max-Min Existence Theorem. For every $x$, $m \le f(x) \le M$, so by the Comparison Property,

$$m(b-a) \le \int_a^b f(x)\,dx \le M(b-a), \qquad m \le \bar{f} \le M$$

where $\bar{f} = \frac{1}{b-a}\int_a^b f(x)\,dx$. Because $f$ is continuous, the Intermediate Value Theorem gives a $c$ in $(a,b)$ with $f(c) = \bar{f}$. Thus

$$\int_a^b f(x)\,dx = f(c)(b-a).$$

---
id: "calc1-notes-varberg-calculus-c0268-q61"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 61
question_label: "61"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Let $A_a^b$ denote the area under the curve $y = x^2$ over the interval $[a,b]$.

(a) Prove that $A_0^b = b^3/3$. Hint: $\Delta x = b/n$, so $x_i = ib/n$, and use circumscribed polygons.

(b) Show that $A_a^b = b^3/3-a^3/3$. Assume that $a \ge 0$.

## Hint

For (a), sum $x_i^2\Delta x$ over the regular partition and let $n \to \infty$. For (b), use $A_a^b = A_0^b-A_0^a$.

## Solution

(a) With $\Delta x = \frac{b}{n}$ and $x_i = \frac{ib}{n}$,

$$A_n = \sum_{i=1}^{n}\left(\frac{ib}{n}\right)^2\frac{b}{n} = \frac{b^3}{n^3}\sum_{i=1}^{n} i^2 = \frac{b^3}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}.$$

As $n \to \infty$, $\frac{(n+1)(2n+1)}{6n^2} \to \frac{2}{6} = \frac13$, so $A_0^b = \boxed{\frac{b^3}{3}}$.

(b) For $0 \le a < b$, the region over $[a,b]$ is the region over $[0,b]$ minus the region over $[0,a]$, so

$$A_a^b = A_0^b-A_0^a = \boxed{\frac{b^3}{3}-\frac{a^3}{3}}.$$

## Rubric Notes

Official answer key: (a) $\frac{b^3}{3}$. (b) $\frac{b^3}{3}-\frac{a^3}{3}$.

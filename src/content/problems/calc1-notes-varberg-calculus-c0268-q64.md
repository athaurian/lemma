---
id: "calc1-notes-varberg-calculus-c0268-q64"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 64
question_label: "64"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)"
---

## Problem

From Special Sum Formulas 1-4 you might guess that

$$1^m+2^m+3^m+\dots+n^m = \frac{n^{m+1}}{m+1}+C_n$$

where $C_n$ is a polynomial in $n$ of degree $m$. Assume that this is true (which it is) and, for $a \ge 0$, let $A_a^b(x^m)$ be the area under the curve $y = x^m$ over the interval $[a,b]$.

(a) Prove that $A_0^b(x^m) = \frac{b^{m+1}}{m+1}$.

(b) Show that $A_a^b(x^m) = \frac{b^{m+1}}{m+1}-\frac{a^{m+1}}{m+1}$.

## Hint

For the regular partition of $[0,b]$, the circumscribed sum is a Riemann sum whose leading term survives in the limit. Then subtract the pieces over $[0,a]$.

## Solution

(a) With $\Delta x = \frac{b}{n}$ and $x_i = \frac{ib}{n}$,

$$A_n = \sum_{i=1}^{n}\left(\frac{ib}{n}\right)^m\frac{b}{n} = \frac{b^{m+1}}{n^{m+1}}\sum_{i=1}^{n} i^m.$$

By the assumed formula, $\sum_{i=1}^{n} i^m = \frac{n^{m+1}}{m+1}+C_n$ with $\deg C_n = m$. Hence

$$A_n = b^{m+1}\left(\frac{1}{m+1}+\frac{C_n}{n^{m+1}}\right),$$

and $\frac{C_n}{n^{m+1}} \to 0$ because $C_n$ has degree $m$. Therefore $A_0^b(x^m) = \boxed{\frac{b^{m+1}}{m+1}}$.

(b) For $0 \le a < b$, the region over $[a,b]$ is the region over $[0,b]$ minus the region over $[0,a]$:

$$A_a^b(x^m) = A_0^b(x^m)-A_0^a(x^m) = \boxed{\frac{b^{m+1}}{m+1}-\frac{a^{m+1}}{m+1}}.$$

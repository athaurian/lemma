---
id: "calc1-notes-varberg-calculus-c0268-q241"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 72
question_label: "72"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)"
references:
  - kind: example
    label: Example 6
    source: Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 298
    excerpt: ■ EXAMPLE 6 Find Dx L0 3 sin t dt in two ways. SOLUTION The easy way is to apply the First Fundamental Theorem of Calculus. x
  - kind: section
    label: Section 5.3
    source: Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 286
    excerpt: Section 5.3 The First Fundamental Theorem of Calculus Near the end of Section 5.1, we studied a problem in which the velocity of an object at time t is given by v = f1t2 = 14 t3 + 1. We found that the distance traveled from time t = 0 to time t = 3 is equal to n

---

## Problem

Prove the Second Fundamental Theorem of Calculus following the method suggested in Example 6 of Section 5.3.

## Hint

Apply the Mean Value Theorem to $F$ on each subinterval of a partition, then recognize a Riemann sum.

## Solution

Let $F$ be an antiderivative of $f$ on $[a,b]$ and let $P$ be a partition $a = x_0 < x_1 < \dots < x_n = b$. On each subinterval the Mean Value Theorem gives a point $c_i$ in $(x_{i-1}, x_i)$ with

$$F(x_i)-F(x_{i-1}) = F'(c_i)\Delta x_i = f(c_i)\Delta x_i.$$

Summing over $i$ telescopes the left side:

$$F(b)-F(a) = \sum_{i=1}^{n} f(c_i)\Delta x_i.$$

The right side is a Riemann sum for $f$. Taking $\|P\| \to 0$ and using the integrability of $f$,

$$F(b)-F(a) = \int_a^b f(x)\,dx.$$

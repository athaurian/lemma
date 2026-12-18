---
id: "calc1-notes-varberg-calculus-c0268-q304"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 53
question_label: "53"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
---

## Problem

Assuming that $u$ and $v$ can be integrated over the interval $[a,b]$ and that the average values over the interval are denoted by $\bar{u}$ and $\bar{v}$, prove or disprove that

(a) $\overline{u+v} = \bar{u}+\bar{v}$

(b) $\overline{ku} = k\bar{u}$, where $k$ is any constant

(c) if $u \le v$ then $\bar{u} \le \bar{v}$

## Hint

Use linearity of the integral for (a) and (b), and the Comparison Property for (c).

## Solution

(a) True:

$$\overline{u+v} = \frac{1}{b-a}\int_a^b(u+v)dx = \frac{1}{b-a}\int_a^b u\,dx + \frac{1}{b-a}\int_a^b v\,dx = \bar{u}+\bar{v}.$$

(b) True:

$$\overline{ku} = \frac{1}{b-a}\int_a^b ku\,dx = k\cdot\frac{1}{b-a}\int_a^b u\,dx = k\bar{u}.$$

(c) True: if $u \le v$ then $\int u \le \int v$ by the Comparison Property, and dividing by $b-a > 0$ gives $\bar{u} \le \bar{v}$.

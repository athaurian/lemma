---
id: "calc1-notes-varberg-calculus-c0268-q100"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)"
references:
  - kind: problem
    label: Problem 33
    id: calc1-notes-varberg-calculus-c0268-q99

---

## Problem

Show that $\int_a^b x^2\,dx = \frac13\left(b^3-a^3\right)$ by an argument like that in Problem 33, but using

$$\bar{x}_i = \left[\frac13\left(x_{i-1}^2+x_{i-1}x_i+x_i^2\right)\right]^{1/2}.$$

Assume that $0 \le a < b$.

## Hint

Squaring the sample point produces a factor that telescopes after multiplying by $x_i-x_{i-1}$.

## Solution

Squaring the sample point gives $\bar{x}_i^2 = \frac13\left(x_{i-1}^2+x_{i-1}x_i+x_i^2\right)$. Therefore

$$R_P = \sum_{i=1}^{n}\bar{x}_i^2\Delta x_i = \frac13\sum_{i=1}^{n}\left(x_{i-1}^2+x_{i-1}x_i+x_i^2\right)\left(x_i-x_{i-1}\right).$$

Using $(u^2+uv+v^2)(v-u) = v^3-u^3$ with $u = x_{i-1}$ and $v = x_i$,

$$R_P = \frac13\sum_{i=1}^{n}\left(x_i^3-x_{i-1}^3\right) = \frac13\left(b^3-a^3\right),$$

a telescoping sum independent of the partition. Taking $\|P\| \to 0$,

$$\int_a^b x^2\,dx = \boxed{\frac13\left(b^3-a^3\right)}.$$

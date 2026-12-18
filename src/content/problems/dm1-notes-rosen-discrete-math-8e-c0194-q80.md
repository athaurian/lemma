---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q80"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 80
question_label: "2.5 #32"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q79
has_diagram: false
---

## Problem

Show that when you substitute $(3n + 1)^2$ for each occurrence of $n$ and $(3m + 1)^2$ for each occurrence of $m$ in the right-hand side of the formula for the function $f(m, n)$ in Exercise 31, you obtain a one-to-one polynomial function $\mathbb{Z} \times \mathbb{Z} \to \mathbb{Z}$. It is an open question whether there is a one-to-one polynomial function $\mathbb{Q} \times \mathbb{Q} \to \mathbb{Q}$.

## Hint

Every $(3k+1)^2$ is a positive integer congruent to $1$ modulo $3$. Use that $f$ is one-to-one on $\mathbb{Z}^+ \times \mathbb{Z}^+$ and that a square has two square roots, one congruent to $1$ and one to $-1$ modulo 3.

## Solution

Define

$$
F(m, n) = \frac{\left((3m+1)^2 + (3n+1)^2 - 2\right)\left((3m+1)^2 + (3n+1)^2 - 1\right)}{2} + (3m+1)^2.
$$

This is a polynomial in $m$ and $n$ with integer coefficients, so it maps $\mathbb{Z} \times \mathbb{Z}$ into $\mathbb{Z}$: for each $k$, $(3k+1)^2 = 9k^2 + 6k + 1 \in \mathbb{Z}^+$, and $F(m,n) = f\left((3m+1)^2, (3n+1)^2\right)$ with $f$ from Exercise 31.

$F$ is one-to-one. Suppose $F(m,n) = F(m',n')$. Since $f$ is one-to-one on $\mathbb{Z}^+ \times \mathbb{Z}^+$,

$$
(3m+1)^2 = (3m'+1)^2 \quad \text{and} \quad (3n+1)^2 = (3n'+1)^2.
$$

From the first, $3m + 1 = \pm(3m' + 1)$. Both $3m+1$ and $3m'+1$ are congruent to $1$ modulo $3$, so the minus case would give $1 \equiv -1 \pmod 3$, impossible. Hence $3m + 1 = 3m' + 1$ and $m = m'$. The same argument gives $n = n'$.

Therefore $F$ is a one-to-one polynomial function from $\mathbb{Z} \times \mathbb{Z}$ to $\mathbb{Z}$.

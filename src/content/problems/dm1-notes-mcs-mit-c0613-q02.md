---
id: "dm1-notes-mcs-mit-c0613-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 2
question_label: "14.2"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q02.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 645)"
has_diagram: false
---

## Problem

You've seen this neat trick for evaluating a geometric sum:

\begin{aligned}
S &= 1 + z + z^2 + \cdots + z^n \\
zS &= z + z^2 + \cdots + z^n + z^{n+1} \\
S - zS &= 1 - z^{n+1} \\
S &= \frac{1-z^{n+1}}{1-z} \quad \text{(where } z \ne 1\text{)}
\end{aligned}

Use the same approach to find a closed-form expression for this sum:

$$T = 1z + 2z^2 + 3z^3 + \cdots + nz^n$$

## Hint

Write $T=\sum_{k=1}^{n} k z^k$ and form $zT$. Subtracting $zT$ from $T$ collapses the coefficients, because consecutive terms differ by one power of $z$.

## Solution

Let $T=\sum_{k=1}^{n} k z^k$. Then

$$zT = \sum_{k=1}^{n} k z^{k+1} = \sum_{k=2}^{n+1} (k-1) z^{k}.$$

Subtracting term by term, the coefficient of $z^k$ is $k-(k-1)=1$ for $2 \le k \le n$, the coefficient of $z^1$ is $1$, and the coefficient of $z^{n+1}$ is $-n$. This produces

$$T - zT = z + z^2 + \cdots + z^n - n z^{n+1}.$$

The geometric part is $z(1-z^n)/(1-z)$, so for $z \ne 1$

$$T(1-z) = \frac{z(1-z^n)}{1-z} - n z^{n+1},$$

and dividing by $1-z$,

$$T = \frac{z(1-z^n)}{(1-z)^2} - \frac{n z^{n+1}}{1-z} = \boxed{\frac{z - (n+1)z^{n+1} + n z^{n+2}}{(1-z)^2}}.$$

As a quick check, for $n=1$ this is $\dfrac{z-(2)z^{2}+z^{3}}{(1-z)^2} = \dfrac{z(1-z)^2}{(1-z)^2}=z$, as expected.

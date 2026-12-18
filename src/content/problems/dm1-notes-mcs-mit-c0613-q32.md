---
id: "dm1-notes-mcs-mit-c0613-q32"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 32
question_label: "14.32"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 658)"
has_diagram: false
audit_notes:
  - "Part (a) of the source is false as stated, as part (c) itself shows. The Solution keeps the statement verbatim and explains the error."
---

## Problem

Suppose $f, g: \mathbb{N}^+ \to \mathbb{N}^+$ and $f \sim g$.

(a) Prove that $2^f \sim 2^g$.

(b) Prove that $f^2 \sim g^2$.

(c) Give examples of $f$ and $g$ such that $2^f \nsim 2^g$. Briefly explain your answer.

## Hint

For (b) use $f^2/g^2 = (f/g)^2$. For (c) recall that $2^f/2^g = 2^{f-g}$, and make $f-g$ unbounded while $f/g \to 1$.

## Solution

(a) The statement is false as written. Counterexample: $f(n)=n^2+n$ and $g(n)=n^2$, both functions $\mathbb{N}^+ \to \mathbb{N}^+$ with $f/g = 1+1/n \to 1$. But

$$\frac{2^f}{2^g} = 2^{f-g} = 2^{n} \to \infty,$$

so $2^f \nsim 2^g$. What is true is the following: if $f-g \to 0$ (in particular if $|f-g|$ is bounded), then $2^f/2^g = 2^{f-g} \to 2^0 = 1$, so $2^f \sim 2^g$. The error in the problem is that $f \sim g$ only forces $(f-g)/g \to 0$, not $f-g \to 0$.

(b) Since $f, g > 0$,

$$\frac{f^2}{g^2} = \left(\frac fg\right)^2 \to 1^2 = 1,$$

so $f^2 \sim g^2$.

(c) The pair $f(n)=n^2+n$, $g(n)=n^2$ works, as in (a): $f \sim g$ but $2^{f-g}=2^n$ grows without bound, so $2^f \nsim 2^g$. A simpler example is $f(n)=n+1$, $g(n)=n$, where $2^f/2^g = 2$.

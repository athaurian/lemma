---
id: "dm1-notes-mcs-mit-c0613-q27"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 27
question_label: "14.27"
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
  - "md_01/refs/mcs_mit.pdf (p. 656)"
has_diagram: false
---

## Problem

Let $f, g$ be nonnegative real-valued functions such that $\lim_{x\to\infty} f(x) = \infty$ and $f \sim g$.

(a) Give an example of $f, g$ such that $\operatorname{NOT}(2^f \sim 2^g)$.

(b) Prove that $\log f \sim \log g$.

(c) Use Stirling's formula to prove that in fact

$$\log(n!) \sim n\log n$$

## Hint

For (a) make $f-g$ have a nonzero limit. For (b) write $\log f - \log g = \log(f/g)$, which tends to 0, while $\log g \to \infty$. For (c) take logs of Stirling's formula.

## Solution

(a) Let $f(x) = x$ and $g(x) = x+1$. Then $f/g \to 1$, but $2^f/2^g = 2^{-1} = 1/2 \not\to 1$.

(b) Since $f \sim g$ and $f \to \infty$, also $g \to \infty$, hence $\log g \to \infty$. Moreover

$$\log f - \log g = \log\left(\frac{f}{g}\right) \to \log 1 = 0$$

by continuity of $\log$ at 1. Dividing,

$$\frac{\log f}{\log g} = 1 + \frac{\log f - \log g}{\log g} \to 1 + 0 = 1,$$

so $\log f \sim \log g$.

(c) Stirling's formula says $n! \sim \sqrt{2\pi n}\,(n/e)^n$. Taking logs,

$$\log(n!) = n\log n - n + \frac12\log(2\pi n) + o(1).$$

Dividing by $n\log n$,

$$\frac{\log(n!)}{n\log n} = 1 - \frac{1}{\log n} + \frac{\log(2\pi n)}{2n\log n} + \frac{o(1)}{n\log n} \to 1,$$

which proves $\log(n!) \sim n\log n$.

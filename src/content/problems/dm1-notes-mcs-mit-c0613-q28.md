---
id: "dm1-notes-mcs-mit-c0613-q28"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 28
question_label: "14.28"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 656-657)"
has_diagram: false
---

## Problem

Determine which of these choices

$$\Theta(n);\quad \Theta(n^2\log n);\quad \Theta(n^2);\quad \Theta(1);\quad \Theta(2^n);\quad \Theta(2^{n\ln n});\quad \text{none of these}$$

describes each function's asymptotic behavior. Full proofs are not required, but briefly explain your answers.

(a) $n + \ln n + (\ln n)^2$

(b) $\dfrac{n^2+2n-3}{n^2-7}$

(c) $\displaystyle\sum_{i=0}^{n} 2^{2i+1}$

(d) $\ln(n^2!)$

(e) $\displaystyle\sum_{k=1}^{n} k\left(1-\frac{1}{2^k}\right)$

## Hint

Find the dominant term of each expression. For the sums, either find a closed form or bound the sum by a constant times its largest term. For (e) split the sum into $\sum k$ and $\sum k/2^k$.

## Solution

(a) $\boxed{\Theta(n)}$. The linear term dominates both log terms.

(b) $\boxed{\Theta(1)}$. The ratio equals $\dfrac{1+2/n-3/n^2}{1-7/n^2} \to 1$.

(c) None of these. $\sum_{i=0}^n 2^{2i+1} = 2\sum_{i=0}^n 4^i = \dfrac{2(4^{n+1}-1)}{3} = \Theta(4^n) = \Theta(2^{2n})$, and $2^{2n}$ is not $\Theta(2^n)$, $\Theta(2^{n\ln n})$ or any of the polynomial choices.

(d) $\boxed{\Theta(n^2\log n)}$ by Problem 14.21, since $\ln(n^2!) = \Theta(n^2\ln n)$.

(e) $\boxed{\Theta(n^2)}$. Split the sum:

$$\sum_{k=1}^n k\left(1-\frac{1}{2^k}\right) = \frac{n(n+1)}{2} - \sum_{k=1}^n \frac{k}{2^k}.$$

The first term is $\Theta(n^2)$ and the second is bounded by the convergent series $\sum_{k\ge1} k/2^k = 2$, so the whole expression is $\Theta(n^2)$.

---
id: "dm1-notes-mcs-mit-c0613-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 4
question_label: "14.4"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q04.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 646)"
has_diagram: false
---

## Problem

Is a Harvard degree really worth more than an MIT degree? Let us say that a new Harvard graduate starts with a monthly salary of \$10K and gets a \$1K raise every month. So after one month, the Harvard grad gets paid \$10K, at the end of the second month they get paid \$11K, at the end of the third month \$12K, ....

On the other hand, a new MIT graduate starts with a monthly salary of \$6,000, but gets a 2% raise every month. So after one month, the MIT grad gets paid \$6K, at the end of the second month they get paid $1.02 \cdot$ \$6K $=$ \$6,120, at the end of the third month $1.02 \cdot$ \$6120 $=$ \$6242.40, ....

Assume inflation is a fixed $0.3\%$ per month. That is, \$1.003 a month from now is worth \$1.00 today.

(a) Write a closed form formula for the total number of thousands of dollars a Harvard grad will earn during the $n$ years after graduation. What is the total when $n=25$?

(b) Write a closed form formula for the value in today's dollars of a Harvard degree, assuming the Harvard grad will work for $n$ years following graduation. What is the value when $n=25$?

(c) Likewise for an MIT degree.

## Hint

Work in months ($12n$ of them) and in thousands of dollars. The Harvard salary is an arithmetic series, the MIT salary a geometric one. For today's dollars, discount the payment in month $k$ by $(1.003)^{-k}$ and use the closed forms for $\sum q^k$ and $\sum k q^k$.

## Solution

Let $N = 12n$ be the number of months. All amounts in thousands of dollars.

(a) Harvard salaries are $10, 11, \ldots, 10+N-1$, so

$$\sum_{k=1}^{N}(9+k) = 9N + \frac{N(N+1)}{2} = \boxed{72n^2 + 114n}.$$

For $n=25$ ($N=300$) this is $\boxed{47{,}850}$ thousand, that is, \$47.85 million.

(b) With $q = \frac{1}{1.003}$, the present value of month $k$'s salary is $(9+k)q^k$, and

$$\sum_{k=1}^{N}(9+k)q^k = \boxed{9q\,\frac{1-q^{N}}{1-q} + q\,\frac{1-(N+1)q^{N}+Nq^{N+1}}{(1-q)^2}}.$$

For $n=25$ this is $\boxed{27{,}140.29}$ thousand, about \$27.14 million.

(c) MIT salaries are $6(1.02)^{k-1}$, so the total is

$$\sum_{k=1}^{N} 6(1.02)^{k-1} = 6\,\frac{(1.02)^{N}-1}{0.02} = \boxed{300\left((1.02)^{N}-1\right)},$$

which for $n=25$ is $\boxed{113{,}770.35}$ thousand, about \$113.77 million. The present value is

$$\sum_{k=1}^{N} 6(1.02)^{k-1}q^k = \boxed{6q\,\frac{1-\left(1.02q\right)^{N}}{1-1.02q}},$$

which for $n=25$ is $\boxed{54{,}282.44}$ thousand, about \$54.28 million.

In both raw and discounted terms the MIT package at $n=25$ is worth about twice the Harvard package, because a 2% monthly raise compounds while a \$1K monthly raise does not. The comparison flips for small $n$, where the Harvard starting salary dominates.

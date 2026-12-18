---
id: "dm1-notes-mcs-mit-c0613-q21"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 21
question_label: "14.21"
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
  - "md_01/refs/mcs_mit.pdf (p. 654)"
has_diagram: false
---

## Problem

Show that

$$\ln(n^2!) = \Theta(n^2 \ln n)$$

Hint: Stirling's formula for $(n^2)!$.

## Hint

Apply $\ln m! = m\ln m - m + \Theta(\ln m)$ with $m=n^2$ and simplify $\ln(n^2)=2\ln n$.

## Solution

Stirling's formula gives $\ln m! = m \ln m - m + \Theta(\ln m)$ (the error term is $\Theta(\ln m)$ because the relative error is $1+O(1/m)$). With $m=n^2$,

$$\ln(n^2!) = n^2\ln(n^2) - n^2 + \Theta(\ln(n^2)) = 2n^2\ln n - n^2 + \Theta(\ln n).$$

For $n \ge 2$, the leading term satisfies $2n^2\ln n - n^2 \ge n^2\ln n$ (since $\ln n \ge 1$), and the whole expression is at most $3n^2\ln n$ for large $n$. More explicitly,

$$\ln(n^2!) = n^2\ln n \left(2 - \frac{1}{\ln n} + O\left(\frac{1}{n^2\ln n}\right)\right),$$

and the bracket lies between fixed positive constants for $n \ge 3$. Hence $\ln(n^2!) = \Theta(n^2\ln n)$.

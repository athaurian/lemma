---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q38"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 38
question_label: "2.4 #38"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q38.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)"
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q35
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q37
has_diagram: false
---

## Problem

Use the technique given in Exercise 35, together with the result of Exercise 37b, to derive the formula for $\sum_{k=1}^{n} k^2$ given in Table 2. [Hint: Take $a_k = k^3$ in the telescoping sum in Exercise 35.]

## Hint

With $a_k = k^3$, the telescoping sum equals $n^3$, while $k^3 - (k-1)^3 = 3k^2 - 3k + 1$. Solve for $\sum k^2$ using the known formula for $\sum k$.

## Solution

Take $a_k = k^3$ in Exercise 35:

$$
\sum_{k=1}^{n} \left(k^3 - (k-1)^3\right) = n^3.
$$

Since $k^3 - (k-1)^3 = 3k^2 - 3k + 1$,

$$
n^3 = 3\sum_{k=1}^{n} k^2 - 3\sum_{k=1}^{n} k + n.
$$

By Exercise 37b, $\sum_{k=1}^{n} k = \dfrac{n(n+1)}{2}$. Substituting and solving for $\sum k^2$:

$$
3\sum_{k=1}^{n} k^2 = n^3 + \frac{3n(n+1)}{2} - n = \frac{2n^3 + 3n^2 + n}{2},
$$

so

$$
\sum_{k=1}^{n} k^2 = \frac{2n^3 + 3n^2 + n}{6} = \boxed{\frac{n(n+1)(2n+1)}{6}}.
$$

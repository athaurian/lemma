---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q196"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 21
question_label: "6.4 Exercise 21"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q196.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $n$ and $k$ are integers with $1 \le k \le n$, then
$$\binom{n}{k} \le \frac{n^k}{2^{k-1}}.$$

## Hint

Use $\binom{n}{k} = n(n-1)\cdots(n-k+1)/k! \le n^k/k!$ and $k! \ge 2^{k-1}$.

## Solution

$\binom{n}{k} = \frac{n(n-1)\cdots(n-k+1)}{k!} \le \frac{n^k}{k!}$. Since $k! = 1 \cdot 2 \cdots k \ge 2^{k-1}$ (each factor after the first is at least 2), we get
$$\binom{n}{k} \le \frac{n^k}{k!} \le \frac{n^k}{2^{k-1}}.$$

---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q193"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 18
question_label: "6.4 Exercise 18"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q193.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $n$ is a positive integer, then
$$1 = \binom{n}{0} < \binom{n}{1} < \cdots < \binom{n}{\lfloor n/2 \rfloor} = \binom{n}{\lceil n/2 \rceil} > \cdots > \binom{n}{n-1} > \binom{n}{n} = 1.$$

## Hint

Compare consecutive coefficients using the ratio $\binom{n}{k+1}/\binom{n}{k} = (n-k)/(k+1)$.

## Solution

For $0 \le k \le n-1$,
$$\frac{\binom{n}{k+1}}{\binom{n}{k}} = \frac{n-k}{k+1}.$$
This ratio is greater than 1 exactly when $k < (n-1)/2$, equal to 1 exactly when $k = (n-1)/2$ (only possible when $n$ is odd), and less than 1 when $k > (n-1)/2$. Hence the coefficients strictly increase up to the middle and strictly decrease afterwards, with the two middle coefficients equal when $n$ is even. The end values are $\binom{n}{0} = \binom{n}{n} = 1$.

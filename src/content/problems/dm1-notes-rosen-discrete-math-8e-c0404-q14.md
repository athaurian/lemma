---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q14"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 14
question_label: "5.3 #63"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "strong-induction"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q14.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)"
rubric_files: []
has_diagram: false
---

## Problem

Exercises 62–64 deal with iterations of the logarithm function. Let $\log n$ denote the logarithm of $n$ to the base 2, as usual. The function $\log^{(k)} n$ is defined recursively by

$$\log^{(k)} n = \begin{cases} n & \text{if } k = 0 \\ \log(\log^{(k-1)} n) & \text{if } \log^{(k-1)} n \text{ is defined and positive} \\ \text{undefined} & \text{otherwise.} \end{cases}$$

The iterated logarithm is the function $\log^* n$ whose value at $n$ is the smallest nonnegative integer $k$ such that $\log^{(k)} n \le 1$.

63. Find the value of $\log^* n$ for these values of $n$.

a) $2$  b) $4$  c) $8$  d) $16$  e) $256$  f) $65536$  g) $2^{2048}$

## Hint

Count how many times you can apply $\log_2$ before the result drops to $1$ or below.

## Solution

a) $\log^* 2 = \boxed{1}$, since $\log 2 = 1 \le 1$.

b) $\log^* 4 = \boxed{2}$, since $\log 4 = 2 > 1$ and $\log 2 = 1 \le 1$.

c) $\log^* 8 = \boxed{3}$, since $\log 8 = 3 > 1$, $\log 3 \approx 1.585 > 1$, and $\log 1.585 \approx 0.66 \le 1$.

d) $\log^* 16 = \boxed{3}$, since $16 \to 4 \to 2 \to 1$.

e) $\log^* 256 = \boxed{4}$, since $256 \to 8 \to 3 \to 1.585 \to 0.66$.

f) $\log^* 65536 = \boxed{4}$, since $65536 \to 16 \to 4 \to 2 \to 1$.

g) $\log^* 2^{2048} = \boxed{5}$, since $2^{2048} \to 2048 \to 11 \to 3.459 \to 1.790 \to 0.840$.

In each case the listed sequence shows the smallest such $k$, because the value just before the last step is still greater than $1$.

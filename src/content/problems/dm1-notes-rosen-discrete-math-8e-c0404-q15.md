---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q15"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 15
question_label: "5.3 #64"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q15.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)"
rubric_files: []
has_diagram: false
---

## Problem

Exercises 62–64 deal with iterations of the logarithm function. Let $\log n$ denote the logarithm of $n$ to the base 2, as usual. The function $\log^{(k)} n$ is defined recursively by

$$\log^{(k)} n = \begin{cases} n & \text{if } k = 0 \\ \log(\log^{(k-1)} n) & \text{if } \log^{(k-1)} n \text{ is defined and positive} \\ \text{undefined} & \text{otherwise.} \end{cases}$$

The iterated logarithm is the function $\log^* n$ whose value at $n$ is the smallest nonnegative integer $k$ such that $\log^{(k)} n \le 1$.

64. Find the largest integer $n$ such that $\log^* n = 5$. Determine the number of decimal digits in this number.

## Hint

Unwind the definition. $\log^* n = 5$ means $\log^{(4)} n > 1$ and $\log^{(5)} n \le 1$. Apply the increasing function $2^x$ at each level to turn the bounds into bounds on $n$.

## Solution

$\log^* n = 5$ means $\log^{(4)} n > 1$ and $\log^{(5)} n \le 1$. Now $\log^{(5)} n \le 1$ is equivalent to $\log^{(4)} n \le 2$, and the condition $\log^{(4)} n > 1$ is kept at each step. Exponentiating repeatedly (log is increasing, and $\log x \le y \iff x \le 2^y$ for $x > 0$):

$$1 < \log^{(4)} n \le 2 \iff 2 < \log^{(3)} n \le 4 \iff 4 < \log^{(2)} n \le 16 \iff 16 < \log n \le 65536 \iff 2^{16} < n \le 2^{65536}.$$

So the largest integer is $n = \boxed{2^{65536}}$.

The number of decimal digits of $2^{65536}$ is $\lfloor 65536 \log_{10} 2 \rfloor + 1 = \lfloor 19728.30\ldots \rfloor + 1 = \boxed{19729}$.

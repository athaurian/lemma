---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q13"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 13
question_label: "5.3 #62"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "strong-induction"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q13.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)"
rubric_files: []
has_diagram: false
---

## Problem

Exercises 62–64 deal with iterations of the logarithm function. Let $\log n$ denote the logarithm of $n$ to the base 2, as usual. The function $\log^{(k)} n$ is defined recursively by

$$\log^{(k)} n = \begin{cases} n & \text{if } k = 0 \\ \log(\log^{(k-1)} n) & \text{if } \log^{(k-1)} n \text{ is defined and positive} \\ \text{undefined} & \text{otherwise.} \end{cases}$$

The iterated logarithm is the function $\log^* n$ whose value at $n$ is the smallest nonnegative integer $k$ such that $\log^{(k)} n \le 1$.

62. Find these values.

a) $\log^{(2)} 16$  b) $\log^{(3)} 256$  c) $\log^{(3)} 2^{65536}$  d) $\log^{(4)} 2^{2^{65536}}$

## Hint

Apply $\log$ (base 2) one step at a time, using $\log 2^r = r$ and $\log 2^r$ for a power of two at each level.

## Solution

a) $\log^{(2)} 16 = \log(\log 16) = \log 4 = \boxed{2}$.

b) $\log^{(3)} 256 = \log(\log(\log 256)) = \log(\log 8) = \log 3 = \boxed{\log_2 3} \approx 1.585$.

c) $\log^{(3)} 2^{65536} = \log(\log(\log 2^{65536})) = \log(\log 65536) = \log 16 = \boxed{4}$.

d) $\log^{(4)} 2^{2^{65536}} = \log(\log(\log(\log 2^{2^{65536}}))) = \log(\log(\log 2^{65536})) = \log(\log 65536) = \log 16 = \boxed{4}$.

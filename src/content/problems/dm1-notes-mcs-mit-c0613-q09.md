---
id: "dm1-notes-mcs-mit-c0613-q09"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 9
question_label: "14.9"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: "$\\sum_{i=1}^{n} \\ln(i+1) \\le \\ln 2 + \\int_1^n \\ln(x+1)\\,dx$"
  - key: "2"
    text: "$\\sum_{i=1}^{n} \\ln(i+1) \\le \\int_0^n \\ln(x+2)\\,dx$"
  - key: "3"
    text: "$\\sum_{i=1}^{n} \\frac{1}{i} \\ge \\int_0^n \\frac{1}{x+1}\\,dx$"
correct_choice:
  - "2"
  - "3"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q09.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 648)"
has_diagram: true
---

## Problem

Assume $n$ is an integer larger than 1. Circle all the correct inequalities below. Explanations are not required, but partial credit for wrong answers will not be given without them. Hint: You may find the graphs in Figure 14.9 helpful.

1. $\displaystyle\sum_{i=1}^{n} \ln(i+1) \le \ln 2 + \int_1^n \ln(x+1)\,dx$

2. $\displaystyle\sum_{i=1}^{n} \ln(i+1) \le \int_0^n \ln(x+2)\,dx$

3. $\displaystyle\sum_{i=1}^{n} \frac{1}{i} \ge \int_0^n \frac{1}{x+1}\,dx$

![Integral bounds for two sums: top panel shows y = ln(x+1) and y = ln(x+2), bottom panel shows y = 1/x and y = 1/(x+1)](/diagrams/dm1-notes-mcs-mit-c0613-q09-fig1.svg)

## Hint

Compare each sum with rectangles under or over the corresponding curve. An increasing integrand makes the sum a right-endpoint (overshooting) sum, a decreasing integrand makes it a left-endpoint (overshooting) sum.

## Solution

1 is false. For $f(x)=\ln(x+1)$, increasing, the integral bound gives $\sum_{i=1}^n f(i) \ge \int_1^n f(x)\,dx + f(1) = \int_1^n \ln(x+1)\,dx + \ln 2$, which is the reverse of the stated inequality (strict for $n>1$).

2 is true. With $g(x)=\ln(x+2)$, increasing, the left-endpoint rectangle sum satisfies $\sum_{i=0}^{n-1} g(i) \le \int_0^n g(x)\,dx$. Since $\sum_{i=0}^{n-1}\ln(i+2)=\sum_{i=1}^{n}\ln(i+1)$, this is exactly inequality 2.

3 is true. With $h(x)=\frac{1}{x+1}$, decreasing, the left-endpoint rectangle sum satisfies $\sum_{i=0}^{n-1} h(i) \ge \int_0^n h(x)\,dx$. Since $\sum_{i=0}^{n-1}\frac{1}{i+1}=\sum_{i=1}^n \frac1i$, this is exactly inequality 3.

So the correct inequalities are 2 and 3.

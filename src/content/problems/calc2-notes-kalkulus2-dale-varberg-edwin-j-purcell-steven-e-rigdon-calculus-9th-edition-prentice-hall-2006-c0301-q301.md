---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q301"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 55
question_label: "55"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

By appealing to the graph of $y = 1/x$, show that
$$\frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n} < \ln n < 1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n - 1}.$$

## Hint

On each interval $[k, k+1]$ compare the area under $y = 1/x$ with the areas of the inscribed and circumscribed rectangles.

## Solution

The function $y = 1/x$ is decreasing for $x > 0$. On $[k, k+1]$ with $k \ge 1$ it satisfies $\frac{1}{k+1} \le \frac{1}{x} \le \frac{1}{k}$, so the area under the curve is squeezed between the areas of the two rectangles:
$$\frac{1}{k+1} < \int_k^{k+1}\frac{dx}{x} < \frac{1}{k}.$$

Sum these inequalities for $k = 1, 2, \ldots, n - 1$. The middle sums telescope:
$$\sum_{k=1}^{n-1}\int_k^{k+1}\frac{dx}{x} = \int_1^n \frac{dx}{x} = \ln n.$$

The left side gives $\frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n}$, and the right side gives $1 + \frac{1}{2} + \cdots + \frac{1}{n-1}$. Hence
$$\frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n} < \ln n < 1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n - 1}.$$

---
id: "dm1-notes-mcs-mit-c0613-q11"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 11
question_label: "14.11"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q11.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 649)"
has_diagram: false
---

## Problem

Use integration to find upper and lower bounds that differ by at most $0.1$ for the following sum. (You may need to add the first few terms explicitly and then use integrals to bound the sum of the remaining terms.)

$$\sum_{i=1}^{\infty} \frac{1}{(2i+1)^2}$$

## Hint

$f(x)=1/(2x+1)^2$ is decreasing, and $\int_k^\infty f(x)\,dx = \dfrac{1}{2(2k+1)}$. Add the first terms explicitly and bound the tail with integrals on either side.

## Solution

Let $f(x)=1/(2x+1)^2$, decreasing, with

$$\int_k^{\infty} \frac{dx}{(2x+1)^2} = \left[-\frac{1}{2(2x+1)}\right]_k^\infty = \frac{1}{2(2k+1)}.$$

For a decreasing $f$, the tail $T_k = \sum_{i=k+1}^{\infty} f(i)$ satisfies

$$\int_{k+1}^{\infty} f(x)\,dx \le T_k \le \int_{k}^{\infty} f(x)\,dx.$$

Adding the first two terms explicitly, $\sum_{i=1}^{\infty} f(i) = \frac19 + \frac{1}{25} + T_2$, and

$$\frac{1}{14} \le T_2 \le \frac{1}{10}.$$

The resulting bounds are

$$\boxed{\frac19 + \frac1{25} + \frac1{14} \approx 0.2225 \le \sum_{i=1}^{\infty}\frac{1}{(2i+1)^2} \le \frac19 + \frac1{25} + \frac1{10} \approx 0.2511},$$

which differ by $\frac{1}{10}-\frac{1}{14} = \frac{1}{35} \approx 0.0286 \le 0.1$.

(For reference, the exact value is $\frac{\pi^2}{8}-1 \approx 0.2337$, inside the interval.)

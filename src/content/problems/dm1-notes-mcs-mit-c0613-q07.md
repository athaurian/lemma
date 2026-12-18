---
id: "dm1-notes-mcs-mit-c0613-q07"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 7
question_label: "14.7"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q07.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 647)"
has_diagram: false
references:
  - kind: section
    label: Section 14.3
    source: md_01/refs/mcs_mit.pdf
    page: 647

---

## Problem

Let

$$S \coloneqq \sum_{n=1}^{5} \sqrt{3n}.$$

Using the Integral Method of Section 14.3, we can find integers $a$, $b$, $c$, $d$ and a real number $e$ such that

$$\int_a^b x^e\,dx \le S \le \int_c^d x^e\,dx.$$

What are appropriate values for $a,\ldots,e$?

## Hint

$f(x)=\sqrt{3x}=\sqrt3\,x^{1/2}$ is weakly increasing. For an increasing $f$, the integral method implies $\int_0^n f \le \sum_{i=1}^n f(i) \le \int_1^{n+1} f$, because the leftmost rectangle fits under the curve from 0 and the rightmost one fits over it.

## Solution

Take $f(x)=\sqrt{3x}=\sqrt3\,x^{1/2}$, which is weakly increasing, and $n=5$. Since the rectangle of height $f(1)$ fits under $f$ on $[0,1]$ and the rectangle of height $f(5)$ fits over $f$ on $[5,6]$,

$$\int_0^5 \sqrt{3x}\,dx \le S \le \int_1^6 \sqrt{3x}\,dx.$$

Factoring out the constant, $\sqrt3\int_0^5 x^{1/2}\,dx \le S \le \sqrt3\int_1^6 x^{1/2}\,dx$. The lower integral uses $a=\boxed{0}$ and $b=\boxed{5}$, the upper integral uses $c=\boxed{1}$ and $d=\boxed{6}$, and $e=\boxed{\frac12}$.

Numerically, $S=\sqrt3\sum_{n=1}^{5}\sqrt n \approx 14.52$, while $\sqrt3\int_0^5 x^{1/2}dx = \frac{2\sqrt3}{3}\cdot 5^{3/2}\approx 12.91$ and $\sqrt3\int_1^6 x^{1/2}dx = \frac{2\sqrt3}{3}\left(6^{3/2}-1\right)\approx 15.82$, and the bounds do contain $S$. The tightest bounds in the problem's literal form (without the factor $\sqrt3$) would need wider limits, which is why the constant is best kept alongside the integrals as shown.

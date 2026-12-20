---
id: "calc2-slides-02-integral-review-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 02 Integral Review"
paper_slug: "calc2-slides-02-integral-review"
question_number: 8
question_label: "Example 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-02-integral-review-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/02-Integral Review.pdf (pp. 38-39)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Approximate the definite integral

$$
\int_1^4 \frac{1}{1+x}\,dx
$$

using the Parabolic Rule with $n = 6$ and give a bound for the absolute value of the error.

## Hint

With $n = 6$ on $[1, 4]$, the step is $\Delta x = \frac{4-1}{6} = \frac{1}{2}$, and the Parabolic (Simpson) Rule weights alternate $4$ and $2$ between the endpoints. For the error bound use $|E_n| \le \frac{(b-a)^5}{180n^4}\max_{[a,b]}|f^{(4)}(x)|$.

## Solution

Take $n = 6$ on $[1, 4]$ with $f(x) = \frac{1}{1+x}$. Then

$$
\begin{aligned}
\int_1^4 \frac{1}{1+x}\,dx
&\approx \frac{b-a}{3n}\left[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + 2f(x_4) + 4f(x_5) + f(x_6)\right] \\
&= \frac{3}{3(6)}\left[f(1.0) + 4f(1.5) + 2f(2.0) + 4f(2.5) + 2f(3.0) + 4f(3.5) + f(4.0)\right] \\
&\approx \frac{1}{6}(5.4984) \approx 0.9164.
\end{aligned}
$$

The error term for the Parabolic Rule involves the fourth derivative of the integrand:

$$
\begin{aligned}
f'(x) &= -\frac{1}{(1+x)^2}, \\
f''(x) &= \frac{2}{(1+x)^3}, \\
f'''(x) &= -\frac{6}{(1+x)^4}, \\
f^{(4)}(x) &= \frac{24}{(1+x)^5}.
\end{aligned}
$$

On $[1, 4]$, $f^{(4)}(x)$ is positive and decreasing, so $|f^{(4)}(x)|$ is largest at $x = 1$, where $f^{(4)}(1) = \frac{24}{(1+1)^5} = \frac{3}{4}$. Thus

$$
|E_6| = \left|-\frac{(b-a)^5}{180n^4}f^{(4)}(c)\right| = \frac{(4-1)^5}{180\cdot 6^4}|f^{(4)}(c)| \le \frac{(4-1)^5}{180\cdot 6^4}\cdot\frac{3}{4} \approx 0.00078.
$$

Therefore the error is no larger than $0.00078$.

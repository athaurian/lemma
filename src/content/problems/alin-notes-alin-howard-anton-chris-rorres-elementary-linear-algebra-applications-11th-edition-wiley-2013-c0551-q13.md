---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.3, Exercise Set 10.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es103"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 564 / book p. 550)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat the calculations in Example 1 using a natural spline to interpolate the five data points.

## Hint

For the natural spline $M_1 = M_5 = 0$, so system (16) is a $3 \times 3$ system for $M_2, M_3, M_4$ with the same right-hand side as in Example 1. Then use Equations (14) and maximize the resulting piecewise cubic.

## Solution

The data are $(-10, .99815)$, $(0, .99987)$, $(10, .99973)$, $(20, .99823)$, $(30, .99567)$ with $h = 10$. The quantities $6(y_{i-1} - 2y_i + y_{i+1})/h^2$ computed in Example 1 are $-.0001116$, $-.0000816$, and $-.0000636$. With $M_1 = M_5 = 0$, system (16) becomes
$$\begin{bmatrix} 4 & 1 & 0 \\ 1 & 4 & 1 \\ 0 & 1 & 4 \end{bmatrix} \begin{bmatrix} M_2 \\ M_3 \\ M_4 \end{bmatrix} = \begin{bmatrix} -.0001116 \\ -.0000816 \\ -.0000636 \end{bmatrix},$$
whose solution is
$$M_2 = -.0000252, \qquad M_3 = -.0000108, \qquad M_4 = -.0000132.$$
Equations (14) then give the natural spline
$$S(x) = \begin{cases} -4.2\cdot 10^{-7}(x+10)^3 + .000214(x+10) + .99815, & -10 \le x \le 0, \\ 2.4\cdot 10^{-7}x^3 - .0000126x^2 + .000088x + .99987, & 0 \le x \le 10, \\ -4\cdot 10^{-8}(x-10)^3 - .0000054(x-10)^2 - .000092(x-10) + .99973, & 10 \le x \le 20, \\ 2.2\cdot 10^{-7}(x-20)^3 - .0000066(x-20)^2 - .000212(x-20) + .99823, & 20 \le x \le 30. \end{cases}$$
On $[0, 10]$ the derivative is $S'(x) = 7.2\cdot 10^{-7}x^2 - .0000252x + .000088$, which vanishes at $x \approx 3.93$ (the other root lies outside the interval). There
$$S(3.93) \approx 1.000036.$$
So the natural spline estimates a maximum density of about $1.00004$ g/cm$^3$ at $3.93^\circ$C.

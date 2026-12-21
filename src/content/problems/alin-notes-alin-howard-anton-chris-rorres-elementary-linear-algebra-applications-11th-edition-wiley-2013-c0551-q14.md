---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.3, Exercise Set 10.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es103"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 564 / book p. 550)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat the calculations in Example 1 using a cubic runout spline to interpolate the five data points.

## Hint

For the cubic runout spline the additional conditions are $M_1 = 2M_2 - M_3$ and $M_5 = 2M_4 - M_3$, which turn system (24) into a $3 \times 3$ system with the same right-hand side as in Example 1.

## Solution

The data are $(-10, .99815)$, $(0, .99987)$, $(10, .99973)$, $(20, .99823)$, $(30, .99567)$ with $h = 10$, and $6(y_{i-1} - 2y_i + y_{i+1})/h^2$ takes the values $-.0001116$, $-.0000816$, $-.0000636$. System (24) is
$$\begin{bmatrix} 6 & 0 & 0 \\ 1 & 4 & 1 \\ 0 & 0 & 6 \end{bmatrix} \begin{bmatrix} M_2 \\ M_3 \\ M_4 \end{bmatrix} = \begin{bmatrix} -.0001116 \\ -.0000816 \\ -.0000636 \end{bmatrix},$$
so
$$M_2 = -.0000186, \quad M_3 = -.0000131, \quad M_4 = -.0000106,$$
and the runout conditions give
$$M_1 = 2M_2 - M_3 = -.0000241, \qquad M_5 = 2M_4 - M_3 = -.0000081.$$
Equations (14) give
$$S(x) = \begin{cases} 9.2\cdot 10^{-8}(x+10)^3 - .0000121(x+10)^2 + .0002833(x+10) + .99815, & -10 \le x \le 0, \\ 9.2\cdot 10^{-8}x^3 - .0000093x^2 + .0000698x + .99987, & 0 \le x \le 10, \\ 4.2\cdot 10^{-8}(x-10)^3 - .0000066(x-10)^2 - .0000887(x-10) + .99973, & 10 \le x \le 20, \\ 4.2\cdot 10^{-8}(x-20)^3 - .0000053(x-20)^2 - .0002072(x-20) + .99823, & 20 \le x \le 30. \end{cases}$$
On $[0, 10]$, $S'(x) = 2.75\cdot 10^{-7}x^2 - .0000186x + .0000698$ vanishes at $x \approx 3.99$ (the other root is outside the interval), and
$$S(3.99) \approx 1.000006.$$
So the cubic runout spline estimates a maximum density of about $1.00001$ g/cm$^3$ at $3.99^\circ$C, very close to the experimental values $1.00000$ g/cm$^3$ at $3.98^\circ$C.

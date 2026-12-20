---
id: "calc2-ik22-cp-06b-q07"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 7
question_label: "A7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Carilah nilai maksimum lokal, minimum lokal, dan saddle point dari fungsi berikut.

$$f(x,y) = y^{2} - 2y\cos(x); \qquad -1 \le x \le 7$$

## Hint

The exponential-like structure comes from a quadratic in $y$: complete the square as $(y-\cos x)^{2}-\cos^{2}x$. Alternatively, solve $f_x=f_y=0$ on the strip $-1\le x\le 7$ and classify with the Hessian.

## Solution

Compute the partial derivatives:

$$f_x = 2y\sin(x), \qquad f_y = 2y - 2\cos(x).$$

From $f_y = 0$, $y = \cos(x)$. From $f_x = 0$, either $y = 0$ or $\sin(x) = 0$.

- If $y = 0$, then $\cos(x) = 0$, giving $x = \frac{\pi}{2}$ or $x = \frac{3\pi}{2}$ inside $[-1,7]$.
- If $\sin(x) = 0$, then $x = 0, \pi, 2\pi$ (all inside $[-1,7]$), with $y = \cos(x) = 1, -1, 1$.

The Hessian is

$$H = \begin{pmatrix} 2y\cos(x) & 2\sin(x) \\ 2\sin(x) & 2 \end{pmatrix}.$$

At $(0,1)$, $(\pi,-1)$ and $(2\pi,1)$: $\det H = 4 > 0$ and $f_{xx} = 2\cos^{2}(x) > 0$ except where $\cos(x)=0$, which does not happen at these points, so all three are local minima with value $f = -1$.

At $\left(\frac{\pi}{2},0\right)$ and $\left(\frac{3\pi}{2},0\right)$: $\det H = -4 < 0$, so both are saddle points with value $f = 0$.

The function has no local maximum on the strip.
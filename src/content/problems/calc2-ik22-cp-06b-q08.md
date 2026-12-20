---
id: "calc2-ik22-cp-06b-q08"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q08.py"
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

$$f(x,y) = \sin(x)\sin(y); \qquad -\pi < x, y < \pi$$

## Hint

Both partial derivatives are products of a sine and a cosine. Solve them on the open square $(-\pi,\pi)\times(-\pi,\pi)$, then classify each point with the Hessian.

## Solution

Compute the partial derivatives:

$$f_x = \cos(x)\sin(y), \qquad f_y = \sin(x)\cos(y).$$

On the open square, either $\cos(x) = 0$ and then $\cos(y) = 0$ (because $\sin(x)\neq 0$), giving $\left(\pm\frac{\pi}{2}, \pm\frac{\pi}{2}\right)$, or $\sin(y) = 0$ and then $\sin(x) = 0$, giving $(0,0)$.

The Hessian is

$$H = \begin{pmatrix} -f & \cos(x)\cos(y) \\ \cos(x)\cos(y) & -f \end{pmatrix}.$$

At $(0,0)$: $f = 0$ and $f_{xy} = 1$, so $\det H = -1 < 0$: saddle point.

At the four points $\left(\pm\frac{\pi}{2}, \pm\frac{\pi}{2}\right)$: $f_{xy} = 0$ and $\det H = f^{2} > 0$, with $f_{xx} = -f$. Hence the points with $f = 1$, namely $\left(\frac{\pi}{2},\frac{\pi}{2}\right)$ and $\left(-\frac{\pi}{2},-\frac{\pi}{2}\right)$, are local maxima, and the points with $f = -1$, namely $\left(\frac{\pi}{2},-\frac{\pi}{2}\right)$ and $\left(-\frac{\pi}{2},\frac{\pi}{2}\right)$, are local minima.
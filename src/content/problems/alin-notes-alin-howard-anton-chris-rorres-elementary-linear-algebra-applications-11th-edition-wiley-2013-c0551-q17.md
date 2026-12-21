---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.3, Exercise Set 10.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es103"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 564 / book p. 550)"
rubric_files: []
has_diagram: false
---

## Problem

(The Clamped Spline) Suppose that, in addition to the $n$ points to be interpolated, we are given specific values $y_1'$ and $y_n'$ for the slopes $S'(x_1)$ and $S'(x_n)$ of the interpolating cubic spline at the endpoints $x_1$ and $x_n$.

(a) Show that
$$2M_1 + M_2 = 6(y_2 - y_1 - hy_1')/h^2, \qquad 2M_n + M_{n-1} = 6(y_{n-1} - y_n + hy_n')/h^2.$$

(b) Using the equations in part (a) and Equations (15), construct an $n \times n$ linear system for $M_1, M_2, \ldots, M_n$ in matrix form.

Remark The clamped spline described in this exercise is the most accurate type of spline for interpolation work if the slopes at the endpoints are known or can be estimated.

## Hint

Set $S'(x_1) = c_1 = y_1'$ and $S'(x_n) = 3a_{n-1}h^2 + 2b_{n-1}h + c_{n-1} = y_n'$, then substitute Equations (14).

## Solution

(a) From Equations (14), $S'(x_1) = c_1 = \dfrac{y_2 - y_1}{h} - \dfrac{(M_2 + 2M_1)h}{6}$. Setting this equal to $y_1'$ and multiplying by $6/h$,
$$\frac{6(y_2 - y_1)}{h^2} - (M_2 + 2M_1) = \frac{6y_1'}{h},$$
so
$$2M_1 + M_2 = \frac{6(y_2 - y_1 - hy_1')}{h^2}.$$
Similarly, at the right endpoint,
$$S'(x_n) = 3a_{n-1}h^2 + 2b_{n-1}h + c_{n-1} = \frac{(M_n + M_{n-1})h}{2} + \frac{y_n - y_{n-1}}{h} - \frac{(M_n + 2M_{n-1})h}{6}.$$
Setting this equal to $y_n'$ and multiplying by $6/h$,
$$2M_n + M_{n-1} + \frac{6(y_n - y_{n-1})}{h^2} = \frac{6y_n'}{h},$$
so
$$2M_n + M_{n-1} = \frac{6(y_{n-1} - y_n + hy_n')}{h^2}.$$

(b) Combining part (a) with Equations (15) gives the $n \times n$ system
$$\begin{bmatrix} 2 & 1 & 0 & \cdots & 0 \\ 1 & 4 & 1 & 0 & \vdots \\ 0 & 1 & 4 & 1 & 0 \\ \vdots & & \ddots & \ddots & \ddots \\ 0 & \cdots & 0 & 1 & 2 \end{bmatrix} \begin{bmatrix} M_1 \\ M_2 \\ \vdots \\ M_{n-1} \\ M_n \end{bmatrix} = \frac{6}{h^2} \begin{bmatrix} y_2 - y_1 - hy_1' \\ y_1 - 2y_2 + y_3 \\ \vdots \\ y_{n-2} - 2y_{n-1} + y_n \\ y_{n-1} - y_n + hy_n' \end{bmatrix}.$$

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.3, Exercise Set 10.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es103"
question_number: 7
question_label: "7"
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

(The Periodic Spline) If it is known or if it is desired that the $n$ points $(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)$ to be interpolated lie on a single cycle of a periodic curve with period $x_n - x_1$, then an interpolating cubic spline $S(x)$ must satisfy
$$S(x_1) = S(x_n), \qquad S'(x_1) = S'(x_n), \qquad S''(x_1) = S''(x_n).$$

(a) Show that these three periodicity conditions require that
$$y_1 = y_n, \qquad M_1 = M_n, \qquad 4M_1 + M_2 + M_{n-1} = 6(y_{n-1} - 2y_1 + y_2)/h^2.$$

(b) Using the three equations in part (a) and Equations (15), construct an $(n-1) \times (n-1)$ linear system for $M_1, M_2, \ldots, M_{n-1}$ in matrix form.

## Hint

For the third condition use $S'(x_1) = c_1$ and $S'(x_n) = 3a_{n-1}h^2 + 2b_{n-1}h + c_{n-1}$, then substitute Equations (14).

## Solution

(a) Since $S(x_1) = y_1$ and $S(x_n) = y_n$, the first condition gives $y_1 = y_n$. Since $S''(x_1) = M_1$ and $S''(x_n) = M_n$, the third gives $M_1 = M_n$. For the slope condition,
$$S'(x_1) = c_1, \qquad S'(x_n) = 3a_{n-1}h^2 + 2b_{n-1}h + c_{n-1},$$
so $3a_{n-1}h^2 + 2b_{n-1}h + c_{n-1} = c_1$. Substituting Equations (14),
$$a_{n-1} = \frac{M_n - M_{n-1}}{6h}, \quad b_{n-1} = \frac{M_{n-1}}{2}, \quad c_{n-1} = \frac{y_n - y_{n-1}}{h} - \frac{(M_n + 2M_{n-1})h}{6},$$
and $c_1 = \dfrac{y_2 - y_1}{h} - \dfrac{(M_2 + 2M_1)h}{6}$, the slope equation becomes
$$\frac{(M_n + M_{n-1})h}{2} + \frac{y_n - y_{n-1}}{h} = \frac{y_2 - y_1}{h} - \frac{(M_2 + 2M_1)h}{6}.$$
Multiplying by $6/h$ and using $M_n = M_1$ and $y_n = y_1$,
$$3(M_1 + M_{n-1}) + \frac{6(y_1 - y_{n-1})}{h^2} = \frac{6(y_2 - y_1)}{h^2} - (M_2 + 2M_1),$$
which rearranges to
$$4M_1 + M_2 + M_{n-1} = \frac{6(y_{n-1} - 2y_1 + y_2)}{h^2}.$$

(b) With $M_n = M_1$ and $y_n = y_1$, the equations in (15) become the rows of the $(n-1) \times (n-1)$ system
$$\begin{bmatrix} 4 & 1 & 0 & \cdots & 0 & 1 \\ 1 & 4 & 1 & 0 & \cdots & 0 \\ 0 & 1 & 4 & 1 & & \vdots \\ \vdots & & \ddots & \ddots & \ddots & 0 \\ 0 & & & 1 & 4 & 1 \\ 1 & 0 & \cdots & 0 & 1 & 4 \end{bmatrix} \begin{bmatrix} M_1 \\ M_2 \\ M_3 \\ \vdots \\ M_{n-1} \end{bmatrix} = \frac{6}{h^2} \begin{bmatrix} y_{n-1} - 2y_1 + y_2 \\ y_1 - 2y_2 + y_3 \\ y_2 - 2y_3 + y_4 \\ \vdots \\ y_{n-2} - 2y_{n-1} + y_1 \end{bmatrix}.$$
The first row is the equation from part (a), the middle rows are Equations (15), and the last row is the last equation of (15) with $M_n$ replaced by $M_1$ and $y_n$ by $y_1$.

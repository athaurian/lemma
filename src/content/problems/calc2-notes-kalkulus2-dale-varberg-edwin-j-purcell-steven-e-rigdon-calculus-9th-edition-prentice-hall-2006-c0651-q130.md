---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q130"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 130
question_label: "12.8 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

30. **Least Squares** Given $n$ points $(x_1,y_1),(x_2,y_2),\ldots,(x_n,y_n)$ in the $xy$-plane, we wish to find the line $y=mx+b$ such that the sum of the squares of the vertical distances from the points to the line is a minimum; that is, we wish to minimize
$$f(m,b)=\sum_{i=1}^{n}(y_i-mx_i-b)^{2}.$$
(See Figure 6. Also, remember that the $x_i$'s and the $y_i$'s are fixed.)

(a) Find $\partial f/\partial m$ and $\partial f/\partial b$, and set these results equal to zero. Show that this leads to the system of equations
$$m\sum_{i=1}^{n}x_i^{2}+b\sum_{i=1}^{n}x_i=\sum_{i=1}^{n}x_iy_i,$$
$$m\sum_{i=1}^{n}x_i+nb=\sum_{i=1}^{n}y_i.$$

(b) Solve this system for $m$ and $b$.

(c) Use the Second Partials Test (Theorem C) to show that $f$ is minimized for this choice of $m$ and $b$.

## Hint

Differentiate under the sum. In part (c) the Hessian of $f$ is constant, and $n\sum x_i^{2}-(\sum x_i)^{2}>0$ is the Cauchy-Schwarz inequality.

## Solution

(a) Differentiating the sum term by term,
$$\frac{\partial f}{\partial m}=-2\sum_{i=1}^{n}x_i(y_i-mx_i-b),\qquad \frac{\partial f}{\partial b}=-2\sum_{i=1}^{n}(y_i-mx_i-b).$$
Setting both equal to zero and dropping the factor $-2$:
$$\sum x_iy_i-m\sum x_i^{2}-b\sum x_i=0,\qquad \sum y_i-m\sum x_i-nb=0,$$
which is exactly the displayed system.

(b) The system is linear in $(m,b)$ with coefficient matrix
$$\begin{pmatrix}\sum x_i^{2} & \sum x_i\\ \sum x_i & n\end{pmatrix}.$$
Its determinant is $n\sum x_i^{2}-\left(\sum x_i\right)^{2}$, which is positive unless all $x_i$ are equal. By Cramer's rule,
$$m=\frac{n\sum x_iy_i-\sum x_i\sum y_i}{n\sum x_i^{2}-\left(\sum x_i\right)^{2}},\qquad b=\frac{\sum x_i^{2}\sum y_i-\sum x_i\sum x_iy_i}{n\sum x_i^{2}-\left(\sum x_i\right)^{2}}.$$
Equivalently $b=\frac{1}{n}\left(\sum y_i-m\sum x_i\right)$, so the line passes through the centroid $(\bar x,\bar y)$.

(c) The second partials are
$$f_{mm}=2\sum x_i^{2},\qquad f_{bb}=2n,\qquad f_{mb}=2\sum x_i.$$
Therefore
$$D=f_{mm}f_{bb}-f_{mb}^{2}=4\left[n\sum x_i^{2}-\left(\sum x_i\right)^{2}\right].$$
By the Cauchy-Schwarz inequality $n\sum x_i^{2}\ge\left(\sum x_i\right)^{2}$, with equality only when all $x_i$ are equal, so $D>0$ in the nondegenerate case. Also $f_{mm}=2\sum x_i^{2}>0$. Hence the critical point from part (b) is a **minimum** of $f$.

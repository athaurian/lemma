---
id: "calc1-worksheet-12-q01"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 12 Kalkulus 1 (MVT & Aplikasi Integral)"
paper_slug: "calc1-worksheet-12"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-12-q01.py"
source_files:
  - "calc_01/worksheets/worksheet_12_reg.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

1. Tentukan (aproksimasikan) semua titik yang nilai fungsinya sama dengan nilai rata-rata fungsi pada interval yang diberikan.

a. $f(x) = x(1 - x)$; $[0,1]$

b. $f(x) = 1 - |x|$; $[-1,1]$

c. $f(x) = e^x$; $[0,2]$

d. $f(x) = \cos(2x)$; $[0, \pi]$

## Hint

Use the mean value theorem for integrals. The average value of $f$ on $[a,b]$ is $\bar f = \frac{1}{b-a}\int_a^b f(x)\,dx$, and the theorem guarantees a point $c \in [a,b]$ with $f(c) = \bar f$. Compute $\bar f$, then solve $f(x) = \bar f$ and keep every solution that lies in the given interval.

## Solution

The average value of $f$ on $[a,b]$ is $\bar f = \dfrac{1}{b-a}\displaystyle\int_a^b f(x)\,dx$. Solve $f(x) = \bar f$ and keep the solutions inside $[a,b]$.

**a.** $\displaystyle\int_0^1 x(1-x)\,dx = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac12 - \frac13 = \frac16$, hence $\bar f = \frac16$. Then

$$x - x^2 = \frac16 \quad\Longleftrightarrow\quad x^2 - x + \frac16 = 0 \quad\Longleftrightarrow\quad x = \boxed{\frac{3 \pm \sqrt{3}}{6}},$$

and both roots lie in $(0,1)$.

**b.** $1 - |x|$ is a triangle of height $1$ and base $2$ over $[-1,1]$, so $\displaystyle\int_{-1}^1 (1-|x|)\,dx = 1$ and $\bar f = \frac12$. Then

$$1 - |x| = \frac12 \quad\Longleftrightarrow\quad |x| = \frac12 \quad\Longleftrightarrow\quad x = \boxed{\pm\frac12}.$$

**c.** $\displaystyle\int_0^2 e^x\,dx = e^2 - 1$, so $\bar f = \frac{e^2-1}{2} \approx 3.1945$. Then

$$e^x = \frac{e^2-1}{2} \quad\Longleftrightarrow\quad x = \boxed{\ln\frac{e^2-1}{2}} \approx 1.1614,$$

which lies in $(0,2)$.

**d.** $\displaystyle\int_0^{\pi} \cos(2x)\,dx = \left[\frac{\sin(2x)}{2}\right]_0^{\pi} = 0$, so $\bar f = 0$. Then

$$\cos(2x) = 0 \quad\Longleftrightarrow\quad x = \frac{\pi}{4} + \frac{k\pi}{2},$$

and the solutions inside $[0,\pi]$ are $x = \boxed{\dfrac{\pi}{4}}$ and $x = \boxed{\dfrac{3\pi}{4}}$.

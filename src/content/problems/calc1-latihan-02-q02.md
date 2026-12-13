---
id: "calc1-latihan-02-q02"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Latihan: Aplikasi Integral (Kalkulus 1 2026/2027)"
paper_slug: "calc1-latihan-02"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-latihan-02-q02.py"
source_files:
  - "calc_01/assignments/latihan_2_aplikasi_integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for this assignment. Every part was checked with SymPy in the verification script."
  - "Academic year and term come from the header printed on the cover page, 'Semester Gasal 2026/2027'."
  - "Page 1 of the PDF is a cover sheet with submission instructions and prints no problem."
---

## Problem

2. Hitung luas permukaan benda padat hasil memutarkan daerah yang dibatasi oleh kurva fungsi berikut ini serta pada sumbu rotasi yang diberikan.

a. $y = \sqrt{1 + e^x}$, $0 \le x \le 1$, pada sumbu-x

b. $x = 1 + 2y^2$, $1 \le y \le 2$, pada sumbu-x

c. $x = 2t^2 + \frac{1}{t}$, $y = 8\sqrt{t}$, $1 \le t \le 3$ pada sumbu-x

d. $x^{2/3} + y^{2/3} = 1$, $0 \le y \le 1$, pada sumbu-y

e. $y = \frac{1}{4}x^2 - \frac{1}{2}\ln x$, $1 \le x \le 2$, pada sumbu-y

f. $x = e^t - t$, $y = 4e^{t/2}$, $0 \le t \le 1$ pada sumbu-y

## Hint

For rotation about the $x$-axis use $S = \int 2\pi y\,ds$, and for rotation about the $y$-axis use $S = \int 2\pi x\,ds$, with $ds = \sqrt{1 + (y')^2}\,dx$, $ds = \sqrt{1 + (x')^2}\,dy$ or $ds = \sqrt{(x')^2 + (y')^2}\,dt$ depending on how the curve is given. In every part the expression under the square root is a perfect square.

## Solution

**(a)** Here $y = \sqrt{1 + e^x}$ on $[0,1]$, rotated about the $x$-axis. With

$$y' = \frac{e^x}{2\sqrt{1 + e^x}}, \qquad 1 + (y')^2 = \frac{4(1 + e^x) + e^{2x}}{4(1 + e^x)} = \frac{(e^x + 2)^2}{4(1 + e^x)},$$

the arc-length element is $ds = \frac{e^x + 2}{2\sqrt{1 + e^x}}\,dx$, and

$$S = \int_0^1 2\pi y\,ds = 2\pi\int_0^1 \sqrt{1 + e^x}\cdot\frac{e^x + 2}{2\sqrt{1 + e^x}}\,dx = \pi\int_0^1(e^x + 2)\,dx = \pi\left[e^x + 2x\right]_0^1 = \boxed{\pi(e + 1)}.$$

**(b)** Here $x = 1 + 2y^2$ on $[1,2]$, rotated about the $x$-axis, so the radius is $y$ and $ds = \sqrt{1 + (dx/dy)^2}\,dy$ with $dx/dy = 4y$. Then

$$S = 2\pi\int_1^2 y\sqrt{1 + 16y^2}\,dy.$$

Substitute $u = 1 + 16y^2$, $du = 32y\,dy$:

$$S = \frac{2\pi}{32}\int_{17}^{65} u^{1/2}\,du = \frac{\pi}{16}\cdot\frac{2}{3}\left[u^{3/2}\right]_{17}^{65} = \boxed{\frac{\pi}{24}\left(65\sqrt{65} - 17\sqrt{17}\right)}.$$

**(c)** Here $x = 2t^2 + \frac{1}{t}$ and $y = 8\sqrt{t}$ on $[1,3]$, rotated about the $x$-axis. Then

$$x' = 4t - \frac{1}{t^2}, \qquad y' = \frac{4}{\sqrt{t}},$$

and

$$(x')^2 + (y')^2 = 16t^2 - 8 + \frac{1}{t^4} + \frac{16}{t} = 16t^2 + \frac{8}{t} + \frac{1}{t^4} = \left(4t + \frac{1}{t^2}\right)^2.$$

Since $4t + \frac{1}{t^2} > 0$ on $[1,3]$, $ds = \left(4t + \frac{1}{t^2}\right)dt$, and

$$S = 2\pi\int_1^3 8\sqrt{t}\left(4t + \frac{1}{t^2}\right)dt = 16\pi\int_1^3\left(4t^{3/2} + t^{-3/2}\right)dt = 16\pi\left[\frac{8}{5}t^{5/2} - 2t^{-1/2}\right]_1^3.$$

At $t = 3$ the bracket is $\frac{72\sqrt{3}}{5} - \frac{2}{\sqrt{3}} = \frac{216\sqrt{3} - 10\sqrt{3}}{15} = \frac{206\sqrt{3}}{15}$, and at $t = 1$ it is $\frac{8}{5} - 2 = -\frac{2}{5}$. So

$$S = 16\pi\left(\frac{206\sqrt{3}}{15} + \frac{2}{5}\right) = \boxed{\frac{32\pi}{15}\left(103\sqrt{3} + 3\right)}.$$

**(d)** The curve $x^{2/3} + y^{2/3} = 1$ with $0 \le y \le 1$ is the quarter arc $x = \cos^3\theta$, $y = \sin^3\theta$, $0 \le \theta \le \pi/2$. Then

$$ds = \sqrt{(x')^2 + (y')^2}\,d\theta = \sqrt{9\cos^4\theta\sin^2\theta + 9\sin^4\theta\cos^2\theta}\,d\theta = 3\sin\theta\cos\theta\,d\theta.$$

Rotating about the $y$-axis, the radius is $x = \cos^3\theta$, so

$$S = 2\pi\int_0^{\pi/2}\cos^3\theta\cdot 3\sin\theta\cos\theta\,d\theta = 6\pi\int_0^{\pi/2}\cos^4\theta\sin\theta\,d\theta = 6\pi\left[-\frac{\cos^5\theta}{5}\right]_0^{\pi/2} = \boxed{\frac{6\pi}{5}}.$$

**(e)** Here $y = \frac{1}{4}x^2 - \frac{1}{2}\ln x$ on $[1,2]$, rotated about the $y$-axis. With

$$y' = \frac{x}{2} - \frac{1}{2x}, \qquad 1 + (y')^2 = 1 + \frac{x^2}{4} - \frac{1}{2} + \frac{1}{4x^2} = \frac{x^2}{4} + \frac{1}{2} + \frac{1}{4x^2} = \frac{1}{4}\left(x + \frac{1}{x}\right)^2,$$

the arc-length element is $ds = \frac{1}{2}\left(x + \frac{1}{x}\right)dx$, and

$$S = \int_1^2 2\pi x\,ds = \pi\int_1^2\left(x^2 + 1\right)dx = \pi\left[\frac{x^3}{3} + x\right]_1^2 = \pi\left(\frac{14}{3} - \frac{4}{3}\right) = \boxed{\frac{10\pi}{3}}.$$

**(f)** Here $x = e^t - t$ and $y = 4e^{t/2}$ on $[0,1]$, rotated about the $y$-axis. Then

$$x' = e^t - 1, \qquad y' = 2e^{t/2}, \qquad (x')^2 + (y')^2 = e^{2t} - 2e^t + 1 + 4e^t = (e^t + 1)^2,$$

so $ds = (e^t + 1)\,dt$. Since $x = e^t - t > 0$ on $[0,1]$, the radius is $x$, and

$$S = 2\pi\int_0^1(e^t - t)(e^t + 1)\,dt = 2\pi\int_0^1\left(e^{2t} + e^t - te^t - t\right)dt.$$

Using $\int te^t\,dt = te^t - e^t$,

$$S = 2\pi\left[\frac{e^{2t}}{2} + 2e^t - te^t - \frac{t^2}{2}\right]_0^1 = 2\pi\left(\frac{e^2}{2} + e - \frac{1}{2} - \frac{5}{2}\right) = \boxed{\pi\left(e^2 + 2e - 6\right)}.$$

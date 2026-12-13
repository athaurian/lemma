---
id: "calc1-latihan-02-q01"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Latihan: Aplikasi Integral (Kalkulus 1 2026/2027)"
paper_slug: "calc1-latihan-02"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-latihan-02-q01.py"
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

1. Hitung panjang kurva fungsi pada interval berikut ini.

a. $y = \ln(\cos x)$, $0 \le x \le \pi/3$

b. $x = \frac{1}{3}\sqrt{y}(y-3)$, $1 \le y \le 9$

c. $x = 3\cos t - \cos 3t$, $y = 3\sin t - \sin 3t$, $0 \le t \le \pi$

## Hint

Use the arc-length formula $L = \int\sqrt{1 + (y')^2}\,dx$ for (a), $L = \int\sqrt{1 + (x')^2}\,dy$ for the curve (b) written as $x = g(y)$, and $L = \int\sqrt{(x')^2 + (y')^2}\,dt$ for (c). In each part the integrand simplifies to a perfect square before integrating.

## Solution

**(a)** For $y = \ln(\cos x)$ on $[0, \pi/3]$,

$$y' = \frac{-\sin x}{\cos x} = -\tan x, \qquad 1 + (y')^2 = 1 + \tan^2 x = \sec^2 x.$$

Since $\sec x > 0$ on $[0, \pi/3]$, the arc-length element is $ds = \sec x\,dx$, so

$$L = \int_0^{\pi/3}\sec x\,dx = \left[\ln\left|\sec x + \tan x\right|\right]_0^{\pi/3} = \ln(2 + \sqrt{3}) - \ln 1 = \boxed{\ln(2 + \sqrt{3})}.$$

**(b)** Write $x = \frac{1}{3}\sqrt{y}(y - 3) = \frac{1}{3}\left(y^{3/2} - 3y^{1/2}\right)$. Then

$$\frac{dx}{dy} = \frac{1}{2}\left(y^{1/2} - y^{-1/2}\right) = \frac{y - 1}{2\sqrt{y}},$$

and

$$1 + \left(\frac{dx}{dy}\right)^2 = 1 + \frac{(y-1)^2}{4y} = \frac{4y + y^2 - 2y + 1}{4y} = \frac{(y+1)^2}{4y}.$$

Since $y \ge 1$, $\sqrt{(y+1)^2/(4y)} = \frac{y+1}{2\sqrt{y}}$, and

$$L = \int_1^9 \frac{y+1}{2\sqrt{y}}\,dy = \frac{1}{2}\int_1^9\left(y^{1/2} + y^{-1/2}\right)dy = \frac{1}{2}\left[\frac{2}{3}y^{3/2} + 2y^{1/2}\right]_1^9.$$

Evaluating, $\left[\frac{2}{3}\cdot 27 + 2\cdot 3\right] - \left[\frac{2}{3} + 2\right] = 24 - \frac{8}{3} = \frac{64}{3}$, so

$$L = \frac{1}{2}\cdot\frac{64}{3} = \boxed{\frac{32}{3}}.$$

**(c)** Differentiate both parametric equations:

$$x' = -3\sin t + 3\sin 3t, \qquad y' = 3\cos t - 3\cos 3t.$$

Then

$$(x')^2 + (y')^2 = 9\left[(\sin 3t - \sin t)^2 + (\cos t - \cos 3t)^2\right].$$

Expanding and using $\sin^2 + \cos^2 = 1$,

$$(x')^2 + (y')^2 = 9\left[2 - 2(\cos 3t\cos t + \sin 3t\sin t)\right] = 9\left[2 - 2\cos 2t\right] = 36\sin^2 t,$$

where the last step uses $1 - \cos 2t = 2\sin^2 t$. On $[0, \pi]$, $\sin t \ge 0$, so $ds = 6\sin t\,dt$ and

$$L = \int_0^\pi 6\sin t\,dt = \left[-6\cos t\right]_0^\pi = 6 + 6 = \boxed{12}.$$

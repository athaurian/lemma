---
id: "calc1-uas-2024-q07"
course: "calc1"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2024/2025)"
paper_slug: "calc1-uas-2024"
question_number: 7
question_label: "7"
points: 20
language: "id"
topics:
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2024-q07.py"
source_files:
  - "calc_01/exams/uas-2024/uas_2024_soal.pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

Hitunglah luas permukaan dari suatu benda yang diperoleh dengan cara memutar satu busur cycloid dengan jari-jari $r$ $x = r(t - \sin (t)), y = r(1 - \cos (t))$ terhadap sumbu-$x$ untuk $0 \le t \le 2\pi$.

## Hint

For a parametric curve rotated about the $x$-axis, the surface area is $S = \int 2\pi y\,ds$ with $ds = \sqrt{x'(t)^2 + y'(t)^2}\,dt$. Simplify $x'^2 + y'^2$ with the identity $1 - \cos t = 2\sin^2\frac{t}{2}$.

## Solution

For a parametric curve $(x(t), y(t))$ with $a \le t \le b$ rotated about the $x$-axis,

$$S = \int_a^b 2\pi\, y(t)\sqrt{x'(t)^2 + y'(t)^2}\,dt.$$

Here

$$x'(t) = r(1 - \cos t), \qquad y'(t) = r\sin t,$$

so

$$x'^2 + y'^2 = r^2\left[(1-\cos t)^2 + \sin^2 t\right] = r^2\left[1 - 2\cos t + \cos^2 t + \sin^2 t\right] = r^2(2 - 2\cos t).$$

Using $1 - \cos t = 2\sin^2\frac{t}{2}$,

$$x'^2 + y'^2 = 4r^2\sin^2\frac{t}{2}, \qquad \sqrt{x'^2 + y'^2} = 2r\sin\frac{t}{2},$$

since $\sin\frac{t}{2} \ge 0$ on $[0, 2\pi]$. Also $y = r(1-\cos t) = 2r\sin^2\frac{t}{2}$. So

$$S = \int_0^{2\pi} 2\pi\cdot 2r\sin^2\frac{t}{2}\cdot 2r\sin\frac{t}{2}\,dt = 8\pi r^2\int_0^{2\pi}\sin^3\frac{t}{2}\,dt.$$

Substitute $u = \frac{t}{2}$, $dt = 2\,du$, with $u$ running from $0$ to $\pi$:

$$\int_0^{2\pi}\sin^3\frac{t}{2}\,dt = 2\int_0^{\pi}\sin^3 u\,du = 2\int_0^{\pi}(1-\cos^2 u)\sin u\,du.$$

With $v = \cos u$,

$$2\int_0^{\pi}(1-\cos^2 u)\sin u\,du = 2\left[-\cos u + \frac{\cos^3 u}{3}\right]_0^{\pi} = 2\left(\frac{2}{3} + \frac{2}{3}\right) = \frac{8}{3}.$$

Finally,

$$S = 8\pi r^2 \cdot \frac{8}{3} = \boxed{\frac{64\pi r^2}{3}}.$$

---
id: "calc1-uas-2022-q03"
course: "calc1"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2022/2023)"
paper_slug: "calc1-uas-2022"
question_number: 3
question_label: "3"
points: 25
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2022-q03.py"
source_files:
  - "calc_01/exams/uas-2022/uas_2022_soal.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan kurva

$$\sqrt[3]{x}^2 + (\sqrt[3]{y})^2 = 1$$

Tentukan:

(a) (15 points) Panjang kurva tersebut di atas sumbu $x$ pada interval $0 \le x \le 1$.

(b) (10 points) Luas permukaan benda yang dihasilkan dari pemutaran kurva tersebut menggelilingi sumbu $x$ pada interval $0 \le x \le 1$.

**Petunjuk:** Anda dapat mengubah persamaan kurva yang diberikan ke dalam persamaan parametrik terlebih dahulu.

## Hint

The curve is the astroid $x^{2/3}+y^{2/3}=1$. Parametrize it as $x = \cos^3 t$, $y = \sin^3 t$. The branch above the $x$-axis with $0 \le x \le 1$ is the quarter $t \in [0, \pi/2]$. Both integrals use $ds = 3\sin t\cos t\,dt$.

## Solution

Since $\sqrt[3]{x}^2 = x^{2/3}$ and $(\sqrt[3]{y})^2 = y^{2/3}$, the curve is the astroid

$$x^{2/3} + y^{2/3} = 1.$$

Following the hint, set

$$x = \cos^3 t, \qquad y = \sin^3 t,$$

for which $x^{2/3}+y^{2/3} = \cos^2 t + \sin^2 t = 1$. The part above the $x$-axis with $0 \le x \le 1$ is the quarter from $(1,0)$ to $(0,1)$, that is $t \in [0, \pi/2]$.

Differentiating,

$$\frac{dx}{dt} = -3\cos^2 t\,\sin t, \qquad \frac{dy}{dt} = 3\sin^2 t\,\cos t,$$

so the speed is

$$ds = \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt = \sqrt{9\cos^4 t\sin^2 t + 9\sin^4 t\cos^2 t}\,dt = 3\sin t\cos t\,dt,$$

because $\sin t\cos t \ge 0$ on $[0, \pi/2]$.

**(a)** The arc length is

$$L = \int_0^{\pi/2} 3\sin t\cos t\,dt = \left[\frac{3}{2}\sin^2 t\right]_0^{\pi/2} = \boxed{\frac{3}{2}}.$$

**(b)** The surface area of revolution about the $x$-axis is

$$S = 2\pi\int_0^{\pi/2} y\,ds = 2\pi\int_0^{\pi/2} \sin^3 t \cdot 3\sin t\cos t\,dt = 6\pi\int_0^{\pi/2} \sin^4 t\cos t\,dt.$$

With the substitution $u = \sin t$, $du = \cos t\,dt$,

$$S = 6\pi\int_0^1 u^4\,du = 6\pi\cdot\frac{1}{5} = \boxed{\frac{6\pi}{5}}.$$

---
id: "calc1-ti-04-q07"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 4 Kalkulus 1"
paper_slug: "calc1-ti-04"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "integral-applications"
  - "derivatives"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-ti-04-q07.py"
source_files:
  - "calc_01/assignments/ti_04.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sebuah cycloid didefinisikan oleh persamaan parametrik berikut:

$$x = 3(t - \sin t), \qquad y = 3(1 - \cos t)$$

untuk setengah busur $0 \le t \le \pi$.

a. Tentukan turunan pertama dari masing-masing persamaan parametrik terhadap $t$, kemudian hitung diferensial panjang busur $ds$ dari kurva cycloid pada interval yang diberikan.

b. Tentukan luas permukaan benda yang diperoleh jika busur cycloid tersebut diputar mengelilingi sumbu-y.

## Hint

For a parametric curve $ds = \sqrt{(dx/dt)^2+(dy/dt)^2}\,dt$, and the surface area for rotation about the $y$-axis is $S = \int 2\pi x\,ds$. Simplify with $1-\cos t = 2\sin^2(t/2)$.

## Solution

**Part a: derivatives and arc-length differential.**

$$\frac{dx}{dt} = 3(1-\cos t), \qquad \frac{dy}{dt} = 3\sin t.$$

Then

$$ds = \sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2}\,dt = \sqrt{9(1-\cos t)^2 + 9\sin^2 t}\,dt = 3\sqrt{1-2\cos t+\cos^2 t+\sin^2 t}\,dt,$$

$$ds = 3\sqrt{2-2\cos t}\,dt = 3\sqrt{2}\sqrt{1-\cos t}\,dt.$$

Use $1-\cos t = 2\sin^2\dfrac t2$. For $0 \le t \le \pi$ we have $\sin\dfrac t2 \ge 0$, so

$$ds = 3\sqrt{2}\cdot\sqrt{2}\sin\frac t2\,dt = \boxed{6\sin\frac t2\,dt}.$$

As a check, the arc length of the half arch is $\int_0^\pi 6\sin\frac t2\,dt = 12$.

**Part b: surface area about the y-axis.**
For rotation about the $y$-axis the surface element is $2\pi x\,ds$, so

$$S = \int_0^\pi 2\pi x\,ds = \int_0^\pi 2\pi\cdot 3(t-\sin t)\cdot 6\sin\frac t2\,dt = 36\pi\int_0^\pi (t-\sin t)\sin\frac t2\,dt.$$

Compute the two pieces. With integration by parts,

$$\int_0^\pi t\sin\frac t2\,dt = \left[-2t\cos\frac t2 + 4\sin\frac t2\right]_0^\pi = 4.$$

For the second piece, use $\sin t = 2\sin\dfrac t2\cos\dfrac t2$:

$$\int_0^\pi \sin t\,\sin\frac t2\,dt = \int_0^\pi 2\sin^2\frac t2\cos\frac t2\,dt = \left[\frac43\sin^3\frac t2\right]_0^\pi = \frac43.$$

Then

$$\int_0^\pi (t-\sin t)\sin\frac t2\,dt = 4 - \frac43 = \frac83,$$

and

$$S = 36\pi\cdot\frac83 = \boxed{96\pi} \approx 301.59.$$

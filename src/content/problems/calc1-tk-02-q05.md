---
id: "calc1-tk-02-q05"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tugas Kelompok 2 Kalkulus 1"
paper_slug: "calc1-tk-02"
question_number: 5
question_label: "Topik 5"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-tk-02-q05.py"
source_files:
  - "calc_01/assignments/tk_02.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Kolam renang sebuah hotel dibuat sedemikian sehingga jika dilihat dari atas, bentuknya seperti daerah yang diapit oleh kurva fungsi $x = (-\sin 2y)$ dan $x = \cos y$ ketika $-\pi/6 \le y \le \pi/2$ dengan asumsi panjang 1 unit merepresentasikan 20 meter.

a. Buatlah sketsa kolam renang tersebut pada koordinat kartesius.

b. Berapa luas dari kolam renang bila dilihat dari atas (dalam satuan meter)?

c. Jika bagian kolam pada kuadran kedua (sebelah kiri sumbu-$y$) memiliki kedalaman 80 cm dan sisanya memiliki kedalaman 180 cm, berapa volume air yang harus diisi ke kolam sampai penuh?

## Hint

Integrate horizontally, $A = \int (x_{\text{right}}-x_{\text{left}})\,dy$, over the given $y$-interval, then convert units with $1$ unit $= 20$ m. For the volume, split the region at the $y$-axis and multiply each part's area by its depth.

## Solution

**a. Sketch of the region.**

The region is bounded on the left by $x = -\sin 2y$ and on the right by $x = \cos y$ for $-\pi/6 \le y \le \pi/2$. Both curves meet at $y = -\pi/6$, in the point $(\sqrt{3}/2, -\pi/6)$, and again at $y = \pi/2$, in the origin. At $y = 0$ the region spans $x$ from $0$ to $1$. For $y < 0$ the whole region lies to the right of the $y$-axis, while for $y > 0$ the left boundary $x = -\sin 2y$ is negative, so the region straddles the axis. The shape is a rounded sliver that is widest near $y = 0$ and closes at both ends.

**b. Area seen from above.**

$$A = \int_{-\pi/6}^{\pi/2}\left(\cos y-(-\sin 2y)\right)dy = \left[\sin y-\frac{1}{2}\cos 2y\right]_{-\pi/6}^{\pi/2} = \frac{3}{2}-\left(-\frac{3}{4}\right) = \frac{9}{4}.$$

That is $\dfrac{9}{4}$ square units. Since $1$ unit represents $20$ m, one square unit is $400$ m$^2$, and

$$A = \frac{9}{4}\cdot 400 = \boxed{900} \text{ m}^2.$$

**c. Volume of water.**

The part in the second quadrant is where $x < 0$, which happens only for $y \in [0, \pi/2]$. Its area is

$$A_{\text{left}} = \int_0^{\pi/2}\sin 2y\,dy = \left[-\frac{1}{2}\cos 2y\right]_0^{\pi/2} = 1 \text{ unit}^2 = 400 \text{ m}^2.$$

The remaining area is $\dfrac{9}{4}-1 = \dfrac{5}{4}$ unit$^2 = 500$ m$^2$. With depths $80$ cm $= 0.8$ m and $180$ cm $= 1.8$ m,

$$V = 400\cdot 0.8+500\cdot 1.8 = 320+900 = \boxed{1220} \text{ m}^3.$$

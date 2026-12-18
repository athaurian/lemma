---
id: "calc1-tk-02-q06"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tugas Kelompok 2 Kalkulus 1"
paper_slug: "calc1-tk-02"
question_number: 6
question_label: "Topik 6"
points: null
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-tk-02-q06.py"
source_files:
  - "calc_01/assignments/tk_02.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Air mineral merek Pacil merancang kemasan baru edisi "Lux". Dilihat dari berkas desain botol, ternyata bentuk 2D-nya dimodelkan dengan daerah yang diapit oleh kurva fungsi $y = 4\cos^2 x$ dan $y = \dfrac{1}{4}\sec^2 x$ ketika $-\pi/3 \le x \le \pi/3$.

a. Buatlah sketsa desain botol air mineral Pacil tersebut pada koordinat kartesius.

b. Berapa luas daerah pada bagian (a)?

c. Berapa volume air mineral yang dapat dituang pada kemasan botol edisi "Lux"? Asumsikan bentuk 3D didapat dengan memutarkan daerah terhadap sumbu-$y$.

## Hint

Use $\cos^2 x = \dfrac{1+\cos 2x}{2}$ for the area and $\dfrac{d}{dx}\tan x = \sec^2 x$ for the upper curve's antiderivative. For the volume about the $y$-axis, use cylindrical shells on the right half and double the result because the region is symmetric about the $y$-axis.

## Solution

Both curves are even, so the region is symmetric about the $y$-axis.

**a. Sketch of the region.**

On $[0, \pi/3]$ the upper curve $y = 4\cos^2 x$ decreases from $4$ at $x = 0$ to $1$ at $x = \pi/3$, while the lower curve $y = \dfrac{1}{4}\sec^2 x$ increases from $\dfrac{1}{4}$ to $1$. The curves meet at $x = \pm\pi/3$ with $y = 1$, and the region is widest at $x = 0$, where it spans $y$ from $\dfrac{1}{4}$ to $4$. Its mirror image about the $y$-axis completes the bottle cross-section.

**b. Area.**

$$A = \int_{-\pi/3}^{\pi/3}\left(4\cos^2 x-\frac{1}{4}\sec^2 x\right)dx = \left[2x+\sin 2x-\frac{1}{4}\tan x\right]_{-\pi/3}^{\pi/3}.$$

The bracket equals $\dfrac{2\pi}{3}+\dfrac{\sqrt{3}}{4}$ at $\pi/3$ and $-\dfrac{2\pi}{3}-\dfrac{\sqrt{3}}{4}$ at $-\pi/3$, so

$$A = \boxed{\frac{4\pi}{3}+\frac{\sqrt{3}}{2}} \approx 5.0548.$$

**c. Volume about the $y$-axis.**

Cylindrical shells on the right half use radius $x$ and height $h(x) = 4\cos^2 x-\dfrac{1}{4}\sec^2 x$. The left half produces the same shells, so

$$V = 2\int_0^{\pi/3}2\pi x\,h(x)\,dx = 4\pi\int_0^{\pi/3}x\left(4\cos^2 x-\frac{1}{4}\sec^2 x\right)dx.$$

With $4\cos^2 x = 2+2\cos 2x$ and integration by parts for the secant term,

$$\int x\left(4\cos^2 x-\frac{1}{4}\sec^2 x\right)dx = x^2+x\sin 2x+\frac{1}{2}\cos 2x-\frac{1}{4}x\tan x-\frac{1}{4}\ln|\cos x|.$$

At $x = \pi/3$ this antiderivative equals $\dfrac{\pi^2}{9}+\dfrac{\pi\sqrt{3}}{12}-\dfrac{1}{4}+\dfrac{\ln 2}{4}$, and at $x = 0$ it equals $\dfrac{1}{2}$. Subtracting,

$$V = 4\pi\left(\frac{\pi^2}{9}+\frac{\pi\sqrt{3}}{12}-\frac{3}{4}+\frac{\ln 2}{4}\right) = \boxed{\frac{\pi\left(4\pi^2+3\sqrt{3}\pi+9\ln 2-27\right)}{9}} \approx 12.2316.$$

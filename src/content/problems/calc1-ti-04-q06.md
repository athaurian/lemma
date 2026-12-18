---
id: "calc1-ti-04-q06"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 4 Kalkulus 1"
paper_slug: "calc1-ti-04"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-ti-04-q06.py"
source_files:
  - "calc_01/assignments/ti_04.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Terdapat 2 kurva dengan persamaan $y = 3e^{-x}$ dan $y = 1 + \frac{1}{2}\sin 2x$. Titik P adalah titik potong kedua kurva.

a. Gambar kedua kurva tersebut dan arsir daerah yang dibatasi oleh kedua kurva dan sumbu-y

b. Tunjukkan bahwa koordinat-x titik P memenuhi persamaan $x = \ln\left(\dfrac{6}{2+\sin 2x}\right)$

c. Gunakan rumus iterasi $x_{n+1} = \ln\left(\dfrac{6}{2+\sin 2x_n}\right)$ dengan $x_0 = 0.7$ untuk menentukan koordinat-x titik P sampai 3 angka desimal

d. Hitung luas daerah yang diarsir

## Hint

Part b is the equality $3e^{-x} = 1+\frac12\sin 2x$ rearranged. The shaded region lies between the two curves from the $y$-axis to $P$.

## Solution

**Part a: sketch.** The curve $y = 3e^{-x}$ starts at $(0,3)$ and decreases towards $0$. The curve $y = 1+\frac12\sin 2x$ oscillates between $0.5$ and $1.5$. Near $x \approx 0.7$ the decreasing exponential crosses the oscillating curve at $P$. The region bounded by both curves and the $y$-axis is the curvilinear triangle with vertices $(0,1)$, $(0,3)$ and $P$, shaded between the curves for $0 \le x \le x_P$.

**Part b: equation for P.**
At $P$ both curves have the same height:

$$3e^{-x} = 1+\frac12\sin 2x = \frac{2+\sin 2x}{2}.$$

Divide by $3$:

$$e^{-x} = \frac{2+\sin 2x}{6}.$$

Take logarithms and multiply by $-1$:

$$x = \boxed{\ln\left(\frac{6}{2+\sin 2x}\right)}.$$

**Part c: iteration.** Start from $x_0 = 0.7$ and apply $x_{n+1} = \ln\left(\dfrac{6}{2+\sin 2x_n}\right)$:

| $n$ | $x_n$ |
| --- | --- |
| 0 | 0.7 |
| 1 | 0.69801 |
| 2 | 0.69824 |
| 3 | 0.69821 |
| 4 | 0.69821 |

The values stabilise at $x_P \approx 0.69821$, so to three decimals

$$x_P \approx \boxed{0.698}.$$

**Part d: area.** The upper curve on $[0,x_P]$ is $y = 3e^{-x}$ and the lower curve is $y = 1+\frac12\sin 2x$. The area is

$$A = \int_0^{x_P}\left(3e^{-x} - 1 - \frac12\sin 2x\right)dx = \left[-3e^{-x} - x + \frac14\cos 2x\right]_0^{x_P}.$$

With $x_P \approx 0.6982145$:

$$A = -3e^{-x_P} - x_P + \frac14\cos 2x_P + 3 - \frac14 \approx -1.4924 - 0.6982 + 0.0435 + 2.75 \approx 0.603.$$

The exact expression is

$$A = \boxed{\frac{11}{4} - 3e^{-x_P} - x_P + \frac{\cos 2x_P}{4}} \approx 0.6027.$$

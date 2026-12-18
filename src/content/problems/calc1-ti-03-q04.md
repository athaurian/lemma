---
id: "calc1-ti-03-q04"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 3 Kalkulus 1"
paper_slug: "calc1-ti-03"
question_number: 4
question_label: "4"
points: 18
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/assignments/ti_03.pdf (p. 2)"
rubric_files:
  - "calc_01/assignments/solutions/solusi_rubrik_tugas_individu_3.pdf (p. 6-7)"
has_diagram: false
has_illegible: false
---

## Problem

Diberikan integral berikut:

$$I_n = \int (\arcsin(x))^n\,dx$$

a. Tentukan nilai $I_0$ dan $I_1$.

b. Untuk $n \ge 2$, ekspresikan $I_n$ dalam $I_{n-2}$ dan $x$.

c. Dengan rumus reduksi yang didapatkan pada bagian (b), cari nilai $I_3$.

Hint: gunakan substitusi $x = \sin(u)$

## Hint

For $I_1$ use parts with $u = \arcsin x$ and $dv = dx$. For the reduction, substitute $x = \sin u$ to turn the integral into $\int u^n\cos u\,du$ and apply parts twice.

## Solution

**a.** For $n = 0$ the integrand is 1:

$$I_0 = \int 1\,dx = \boxed{x + C}.$$

For $I_1 = \int \arcsin x\,dx$, take $u = \arcsin x$ and $dv = dx$, so $du = \frac{dx}{\sqrt{1-x^2}}$ and $v = x$:

$$I_1 = x\arcsin x - \int \frac{x}{\sqrt{1-x^2}}\,dx.$$

With $w = 1 - x^2$ and $dw = -2x\,dx$,

$$I_1 = x\arcsin x + \frac{1}{2}\int w^{-1/2}\,dw = x\arcsin x + \sqrt{w} = \boxed{x\arcsin x + \sqrt{1-x^2} + C}.$$

**b.** Substitute $x = \sin u$, so $dx = \cos u\,du$ and $u = \arcsin x$:

$$I_n = \int u^n\cos u\,du.$$

Parts with $w = u^n$ and $dv = \cos u\,du$ (so $dw = n u^{n-1}\,du$ and $v = \sin u$):

$$I_n = u^n\sin u - n\int u^{n-1}\sin u\,du.$$

Parts again with $w = u^{n-1}$ and $dv = \sin u\,du$ (so $dw = (n-1)u^{n-2}\,du$ and $v = -\cos u$):

$$I_n = u^n\sin u - n\left(-u^{n-1}\cos u + (n-1)\int u^{n-2}\cos u\,du\right) = u^n\sin u + n u^{n-1}\cos u - n(n-1)I_{n-2}.$$

Since $\sin u = x$ and $\cos u = \sqrt{1-x^2}$,

$$I_n = \boxed{x(\arcsin x)^n + n\sqrt{1-x^2}\,(\arcsin x)^{n-1} - n(n-1)I_{n-2}}.$$

**c.** With $n = 3$:

$$I_3 = x(\arcsin x)^3 + 3\sqrt{1-x^2}\,(\arcsin x)^2 - 6I_1 = \boxed{x(\arcsin x)^3 + 3\sqrt{1-x^2}\,(\arcsin x)^2 - 6\left(x\arcsin x + \sqrt{1-x^2}\right) + C}.$$

## Rubric Notes

Official solution (verbatim from the rubric, math in KaTeX):

- a. $I_0 = \int 1\,dx = x + C$
- $I_1 = \int \arcsin(x)\,dx$. Misalkan $u = \arcsin(x)$ dan $dv = dx$, maka $du = \frac{1}{\sqrt{1-x^2}}\,dx$ dan $v = x$, maka $I_1 = x\arcsin(x) - \int \frac{x}{\sqrt{1-x^2}}\,dx$
- Selesaikan integralnya dengan substitusi $w = 1 - x^2$, maka $dw = -2x\,dx$. $I_1 = x\arcsin(x) + \frac{1}{2}\int \frac{1}{\sqrt{w}}\,dw = x\arcsin(x) + \sqrt{w} = x\arcsin(x) + \sqrt{1-x^2} + c$
- b. Substitusi $x = \sin(u)$: $I_n = \int u^n\cos(u)\,du$
- Lakukan integration by parts dengan $w = u^n$ dan $dv = \cos(u)\,du$, maka $dw = n u^{n-1}\,du$ dan $v = \sin(u)$: $I_n = u^n\sin(u) - n\int u^{n-1}\sin(u)\,du$
- Lakukan integration by parts kedua kali dengan $w = u^{n-1}$ dan $dv = \sin(u)\,du$, maka $dw = (n-1)u^{n-2}\,du$ dan $v = -\cos(u)$: $I_n = u^n\sin(u) - n\left(-u^{n-1}\cos(u) + (n-1)\int u^{n-2}\cos(u)\,du\right)$
- $I_n = u^n\sin(u) + n u^{n-1}\cos(u) - n(n-1)I_{n-2}$
- $I_n = (\arcsin x)^n x + n\sqrt{1-x^2}(\arcsin x)^{n-1} - n(n-1)I_{n-2}$
- c. $I_3 = (\arcsin x)^3 x + 3\sqrt{1-x^2}(\arcsin x)^2 - 6I_1$
- $I_3 = (\arcsin x)^3 x + 3\sqrt{1-x^2}(\arcsin x)^2 - 6\left(x\arcsin x + \sqrt{1-x^2}\right) + C$

Grading breakdown (verbatim, Indonesian):

- a. (Nilai max 6)
  - Menentukan nilai $I_0$ dengan benar [1]
  - Menentukan $u$, $dv$, $du$, $v$ dengan benar [2] (masing-masing bernilai 0.5)
  - Melakukan integration by parts dengan benar [1]
  - Menyelesaikan suku integral dengan benar [2]
    - Pemilihan $u$ salah $[-1]$
    - Hasil integral salah $[-1]$ (Jika $u$ salah, tetap berikan poin selama hasilnya benar dengan nilai $u$ yang digunakan)
- b. (Nilai max 10)
  - Melakukan substitusi dengan benar [2] (Jika memilih untuk tidak menggunakan substitusi, tetap berikan poin)
  - Menentukan $w$, $dv$, $dw$, $v$ dengan benar [2] (masing-masing bernilai 0.5)
  - Melakukan integration by parts dengan benar [1]
  - Menentukan $w$, $dv$, $dw$, $v$ untuk IBP kedua dengan benar [2] (masing-masing bernilai 0.5)
  - Melakukan integration by parts dengan benar [1]
  - Mengubah hasil integral menjadi dalam $I_{n-2}$ dan $x$ dengan benar [2]
- c. (Nilai max 2)
  - Menentukan nilai $I_3$ menggunakan rumus reduksi yang didapatkan pada bagian (b) dengan benar [2]
    - Jika bagian b salah sehingga nomor ini menjadi salah $[-1]$
    - Jika tidak menggunakan rumus dari bagian (b) $[-2]$
- $[-1]$ untuk setiap kelupaan $+C$
- **Total: 18**

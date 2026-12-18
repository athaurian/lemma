---
id: "calc1-ti-03-q08"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 3 Kalkulus 1"
paper_slug: "calc1-ti-03"
question_number: 8
question_label: "8"
points: 15
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "calc_01/assignments/ti_03.pdf (p. 3)"
rubric_files:
  - "calc_01/assignments/solutions/solusi_rubrik_tugas_individu_3.pdf (p. 12-14)"
has_diagram: false
has_illegible: false
---

## Problem

Tentukan hasil integral tak tentu berikut

$$\int \frac{1}{x^{\frac{2x}{\ln(x)}} - 5x^{\frac{x}{\ln(x)}} + 6}\,dx$$

## Hint

Since $x = e^{\ln x}$, the powers simplify: $x^{k/\ln x} = e^{k}$. Reduce the denominator to a quadratic in $e^x$, then substitute $u = e^x$ and use partial fractions.

## Solution

Because $x^{k/\ln x} = e^{\ln x \cdot k/\ln x} = e^{k}$,

$$x^{\frac{2x}{\ln(x)}} = e^{2x}, \qquad x^{\frac{x}{\ln(x)}} = e^{x},$$

so the integral becomes

$$\int \frac{dx}{e^{2x} - 5e^x + 6} = \int \frac{dx}{(e^x - 2)(e^x - 3)}.$$

Substitute $u = e^x$. Then $du = e^x\,dx = u\,dx$ and $dx = \frac{du}{u}$:

$$\int \frac{du}{u(u-2)(u-3)}.$$

Partial fractions:

$$\frac{1}{u(u-2)(u-3)} = \frac{A}{u} + \frac{B}{u-2} + \frac{C}{u-3},$$

with $A = \frac{1}{(-2)(-3)} = \frac{1}{6}$, $B = \frac{1}{2\cdot(-1)} = -\frac{1}{2}$, and $C = \frac{1}{3\cdot 1} = \frac{1}{3}$. Then

$$\int \frac{du}{u(u-2)(u-3)} = \frac{1}{6}\ln|u| - \frac{1}{2}\ln|u-2| + \frac{1}{3}\ln|u-3| + C,$$

and with $u = e^x$,

$$\int \frac{1}{x^{\frac{2x}{\ln(x)}} - 5x^{\frac{x}{\ln(x)}} + 6}\,dx = \boxed{\frac{x}{6} - \frac{1}{2}\ln|e^x - 2| + \frac{1}{3}\ln|e^x - 3| + C}.$$

## Rubric Notes

Official solution (transcribed from the rubric, math in KaTeX):

- Mengubah bentuk pangkat: $x^{\frac{2x}{\ln(x)}} = e^{4x}$ dan $x^{\frac{x}{\ln(x)}} = e^{2x}$, sehingga integralnya menjadi $\int \frac{1}{e^{4x} - 5e^{2x} + 6}\,dx$
- Substitusi $u = e^{2x}$, maka $du = 2e^{2x}\,dx$ dan $dx = \frac{du}{2e^{2x}} = \frac{du}{2u}$. Maka integralnya menjadi $\frac{1}{2}\int \frac{1}{u(u^2-5u+6)}\,du = \frac{1}{2}\int \frac{1}{u(u-2)(u-3)}\,du$
- Dekomposisi: $\frac{1}{u(u-2)(u-3)} = \frac{A}{u} - \frac{B}{u-2} + \frac{C}{u-3}$
- Kalikan kedua sisi dengan $u(u-2)(u-3)$: $1 = A(u-2)(u-3) - Bu(u-3) + Cu(u-2)$, lalu ekspansi menjadi $1 = A(u^2-5u+6) - B(u^2-3u) + C(u^2-2u)$
- Kelompokkan koefisiennya menjadi $1 = (A-B+C)u^2 + (-5A+3B-2C)u + 6A$. Dengan membandingkan koefisien diperoleh $A-B+C = 0$, $-5A+3B-2C = 0$, dan $6A = 1$
- Selesaikan sistem persamaan linearnya untuk mendapatkan $A = \frac{1}{6}$, $B = \frac{1}{2}$, $C = \frac{1}{3}$
- Maka $\frac{1}{2}\int \frac{1}{u(u^2-5u+6)}\,du = \frac{1}{2}\int\left(\frac{1}{6u} - \frac{1}{2(u-2)} + \frac{1}{3(u-3)}\right)du = \frac{1}{2}\left(\frac{1}{6}\ln|u| - \frac{1}{2}\ln|u-2| + \frac{1}{3}\ln|u-3|\right) + C = \frac{x}{6} - \frac{1}{4}\ln|e^{2x} - 2| + \frac{1}{6}\ln|e^{2x} - 3| + C$

[Verification Note: the printed exponents are $\frac{2x}{\ln x}$ and $\frac{x}{\ln x}$, so $x^{\frac{2x}{\ln(x)}} = e^{2x}$ and $x^{\frac{x}{\ln(x)}} = e^x$, not $e^{4x}$ and $e^{2x}$ as used in the rubric (numerically at $x = 2$: $x^{\frac{2x}{\ln x}} = 54.598 = e^4$ and $x^{\frac{x}{\ln x}} = 7.389 = e^2$). The rubric solves $\int \frac{dx}{e^{4x}-5e^{2x}+6}$, a different integrand. For the printed one, $u = e^x$ reduces it to $\int \frac{du}{u(u-2)(u-3)}$, equal to $\frac{x}{6} - \frac{1}{2}\ln|e^x-2| + \frac{1}{3}\ln|e^x-3| + C$ (verified with SymPy).]

Grading breakdown (verbatim, Indonesian):

- Mengubah $x^{\frac{2x}{\ln(x)}}$ dan $x^{\frac{x}{\ln(x)}}$ menjadi $e^{4x}$ dan $e^{2x}$ [1] (masing-masing 0.5 poin) (Nilai max 1)
- Melakukan substitusi $u = e^{2x}$ dengan benar [1] (Nilai max 1)
- Memfaktorkan penyebut menjadi $u(u-2)(u-3)$ [1] (Nilai max 1)
- Menulis bentuk dekomposisi $\frac{A}{u} - \frac{B}{u-2} + \frac{C}{u-3}$ dengan benar [3] (masing-masing suku bernilai 1) (Nilai max 3)
- Menyamakan pembilang dan membentuk sistem persamaan dengan benar [3] (Nilai max 3)
- Memperoleh $A = \frac{1}{6}$, $B = \frac{1}{2}$, $C = \frac{1}{3}$. Tiap konstanta [1 poin] (Nilai max 3)
- Mengintegralkan tiap suku dengan benar. Tiap suku [1 poin]. Jika konstanta sebelumnya salah, tetapi integrasi benar dengan hasil yang bersesuaian, tetap berikan poin penuh. (Nilai max 3)
- **Total: 15**

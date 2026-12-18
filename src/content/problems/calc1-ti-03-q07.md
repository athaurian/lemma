---
id: "calc1-ti-03-q07"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 3 Kalkulus 1"
paper_slug: "calc1-ti-03"
question_number: 7
question_label: "7"
points: 10
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/assignments/ti_03.pdf (p. 3)"
rubric_files:
  - "calc_01/assignments/solutions/solusi_rubrik_tugas_individu_3.pdf (p. 11-12)"
has_diagram: false
has_illegible: false
---

## Problem

Diketahui fungsi $f(x) = x^2 e^x$. Seorang mahasiswa menduga bahwa antiturunan fungsi tersebut berbentuk:

$$F(x) = e^x(ax^2 + bx + c)$$

dengan $a, b, c$ merupakan konstanta real.

Tentukan nilai $a, b, c$ sehingga $F(x)$ benar-benar merupakan antiturunan dari $f(x)$. Selanjutnya, tentukan antiturunan umumnya.

## Hint

$F$ is an antiderivative of $f$ exactly when $F'(x) = f(x)$. Differentiate $F$ with the product rule, collect powers of $x$, and match the coefficients of $x^2e^x$.

## Solution

Require $F'(x) = f(x)$. By the product rule,

$$F'(x) = e^x(ax^2 + bx + c) + e^x(2ax + b) = e^x\left[ax^2 + (2a+b)x + (b+c)\right].$$

Since $e^x \ne 0$, comparing with $f(x) = x^2 e^x$ coefficient by coefficient:

- $x^2$: $a = 1$
- $x$: $2a + b = 0 \Rightarrow b = -2$
- constant: $b + c = 0 \Rightarrow c = 2$

With these coefficients the general antiderivative is

$$\int x^2 e^x\,dx = \boxed{e^x(x^2 - 2x + 2) + C}.$$

## Rubric Notes

Official solution (verbatim from the rubric, math in KaTeX):

- $F(x)$ merupakan antiturunan $f(x)$ jika $F'(x) = f(x)$. Turunkan $F(x)$ dengan aturan hasil kali: $F'(x) = e^x(ax^2 + bx + c) + e^x(2ax + b) = e^x\left[ax^2 + (2a+b)x + (b+c)\right]$
- Samakan dengan $f(x) = x^2 e^x$. Karena $e^x \ne 0$, koefisien kedua polinom harus sama: $x^2$: $a = 1$, $x$: $2a + b = 0 \Rightarrow b = -2$, konstanta: $b + c = 0 \Rightarrow c = 2$
- Jawaban akhir: $a = 1$, $b = -2$, $c = 2$ dan $\int x^2 e^x\,dx = e^x(x^2 - 2x + 2) + C$

Grading breakdown (verbatim, Indonesian):

- Menyatakan syarat $F'(x) = f(x)$ (Nilai max 1)
- Menurunkan $F(x)$ dengan aturan hasil kali dengan benar (Nilai max 2)
- Mengelompokkan $F'(x) = e^x\left[ax^2 + (2a+b)x + (b+c)\right]$ (Nilai max 1)
- Menyamakan koefisien sehingga diperoleh $a = 1$, $2a + b = 0$, dan $b + c = 0$ (Nilai max 2)
- Memperoleh $a = 1$, $b = -2$, $c = 2$. Tiap konstanta [1 poin]. Jika turunan sebelumnya salah, tetapi penyelesaian benar dengan hasil yang bersesuaian, tetap berikan poin penuh. (Nilai max 3)
- Menuliskan antiturunan umum $e^x(x^2 - 2x + 2) + C$ (Nilai max 1)
- **Total: 10**

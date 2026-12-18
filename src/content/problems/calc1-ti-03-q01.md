---
id: "calc1-ti-03-q01"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 3 Kalkulus 1"
paper_slug: "calc1-ti-03"
question_number: 1
question_label: "1"
points: 10
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/assignments/ti_03.pdf (p. 2)"
rubric_files:
  - "calc_01/assignments/solutions/solusi_rubrik_tugas_individu_3.pdf (p. 2-3)"
has_diagram: false
has_illegible: false
---

## Problem

Diketahui dua fungsi sebagai berikut:

$$\begin{aligned} A(x) &= -\frac{1}{12}\cos(6x) + \frac{1}{4}\cos(2x) \\ B(x) &= -\frac{1}{3}\cos^3(2x) \end{aligned}$$

Tentukan apakah $A(x)$ dan $B(x)$ merupakan antiturunan dari fungsi yang sama. Jika ya, tentukan fungsi tersebut dan selisih kedua antiturunannya.

## Hint

Differentiate both functions. If they are antiderivatives of the same function, their derivatives must be identical, so compare $A'(x)$ and $B'(x)$ after applying the sum-to-product identity for $\sin P - \sin Q$.

## Solution

Differentiate $A$ term by term:

$$A'(x) = -\frac{1}{12}\cdot(-6\sin(6x)) + \frac{1}{4}\cdot(-2\sin(2x)) = \frac{1}{2}\sin(6x) - \frac{1}{2}\sin(2x).$$

Factor and use $\sin P - \sin Q = 2\cos\dfrac{P+Q}{2}\sin\dfrac{P-Q}{2}$ with $P = 6x$ and $Q = 2x$:

$$A'(x) = \frac{1}{2}\left[\sin(6x) - \sin(2x)\right] = \frac{1}{2}\cdot 2\cos(4x)\sin(2x) = \cos(4x)\sin(2x).$$

Differentiate $B$ with the chain rule:

$$B'(x) = -\frac{1}{3}\cdot 3\cos^2(2x)\cdot(-\sin(2x))\cdot 2 = 2\cos^2(2x)\sin(2x).$$

Using $2\cos^2\theta = 1 + \cos(2\theta)$,

$$B'(x) = (1 + \cos(4x))\sin(2x) = \sin(2x) + \cos(4x)\sin(2x),$$

so $B'(x) - A'(x) = \sin(2x) \ne 0$. For example, at $x = \pi/4$, $A'(\pi/4) = -1$ while $B'(\pi/4) = 0$.

$A$ and $B$ are **not** antiderivatives of the same function. Equivalently, $A(x) - B(x) = \frac{1}{2}\cos(2x)$ is not constant.

## Rubric Notes

Official solution (verbatim from the rubric, math in KaTeX):

- Turunkan fungsi $A(x)$: $A'(x) = \frac{1}{2}\sin(6x) - \frac{1}{2}\sin(2x) = \frac{1}{2}\left[\sin(6x) - \sin(2x)\right]$
- Gunakan identitas $\sin P - \sin Q = 2\cos\left(\frac{P+Q}{2}\right)\sin\left(\frac{P-Q}{2}\right)$. Diperoleh $A'(x) = \cos(4x)\sin(2x)$
- Turunkan fungsi $B(x)$ menggunakan aturan rantai: $B'(x) = 2\cos^2(2x)\sin(2x)$
- Gunakan identitas $2\cos^2\theta = 1 + \cos 2\theta$ agar kedua turunan dapat dibandingkan: $B'(x) = (1 + \cos 4x)\sin 2x = \sin 2x + \cos 4x \sin 2x$
- $B'(x) - A'(x) = \sin 2x \ne 0$. Contohnya, di $x = \pi/4$ diperoleh $A'(\pi/4) = -1$, sedangkan $B'(\pi/4) = 0$
- Karena selisihnya tidak nol, turunan ini tidak sama dengan $A'(x)$. Dengan demikian, kedua fungsi tidak merupakan antiturunan dari fungsi yang sama
- Jawaban akhir: $A'(x) \ne B'(x)$, dengan $A'(x) = \cos(4x)\sin(2x)$ dan $B'(x) = 2\cos^2(2x)\sin(2x)$

Grading breakdown (verbatim, Indonesian):

- Menentukan $A'(x) = \frac{1}{2}\sin 6x - \frac{1}{2}\sin 2x$ dengan benar. Tiap suku [1 poin] (Nilai max 2)
- Menyederhanakan $A'(x) = \cos 4x \sin 2x$ dengan identitas selisih sinus (Nilai max 2)
- Menentukan $B'(x) = 2\cos^2(2x)\sin 2x$ dengan aturan rantai: turunan pangkat luar [1 poin], turunan fungsi dalam $(-\sin 2x)\cdot 2$ [1 poin] (Nilai max 2)
- Menunjukkan $A'(x) \ne B'(x)$ dengan identitas $2\cos^2\theta = 1 + \cos 2\theta$ atau uji nilai di satu titik, sehingga selisihnya $\sin 2x \ne 0$. Hanya menyatakan "bentuknya berbeda" tanpa pembuktian diberi 1 poin. (Nilai max 3)
- Menyimpulkan $A$ dan $B$ bukan antiturunan dari fungsi yang sama (Nilai max 1)
- **Total: 10**

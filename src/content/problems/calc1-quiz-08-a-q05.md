---
id: "calc1-quiz-08-a-q05"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 8 Kalkulus 1 (Kode A, 27 Nov 2026)"
paper_slug: "calc1-quiz-08-a-2026"
question_number: 2
question_label: "2"
points: 40
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_8_kode_a.pdf (pp. 3-4)"
rubric_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_8_kode_a.pdf (pp. 4-5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The same PDF carries the statement, the official solution and the rubric."
  - "The 2025 Quiz 8 Kode A paper archived as calc_01/quizzes/kuis_08_kode_a.pdf is a different paper and is transcribed as q01-q03."
  - "Academic year and term inferred from the printed date 27 Nov 2026."
  - "The solution page embeds two plot images that could not be inspected by text extraction. No diagram is reproduced."
---

## Problem

2. [40 poin] Diberikan kurva $y = 3\sin x + 4\cos x$ dan sumbu-$x$ pada interval $[0, 2\pi]$. Hitunglah total luas daerah yang dibatasi oleh kurva dan sumbu-$x$ tersebut.

## Hint

Locate the zeros of the curve on $[0, 2\pi]$ and split the interval wherever the sign changes. Each piece contributes its absolute area, and the antiderivative is $F(x) = -3\cos x + 4\sin x$.

## Solution

The curve meets the $x$-axis where $3\sin x + 4\cos x = 0$. Since $\cos x = 0$ would leave $3 \ne 0$, divide by $\cos x$ to obtain $\tan x = -4/3$. The tangent is negative, which places the two zeros in $[0, 2\pi]$ in quadrants II and IV.

For the quadrant II zero $x_1$, $\sin x_1 = \frac45$ and $\cos x_1 = -\frac35$. For the quadrant IV zero $x_2$, $\sin x_2 = -\frac45$ and $\cos x_2 = \frac35$. Numerically $x_1 = \pi - \arctan\frac43 \approx 2.2143$ and $x_2 = 2\pi - \arctan\frac43 \approx 5.3559$.

Testing the sign, at $x = 0$ the value is $4 > 0$. The curve is positive on $[0, x_1)$, negative on $(x_1, x_2)$ and positive on $(x_2, 2\pi]$. Split the region into three areas $A_1$, $A_2$, $A_3$ so the signed integral does not cancel.

With $F(x) = \int (3\sin x + 4\cos x)\,dx = -3\cos x + 4\sin x$, the values at the bounds are

| $x$ | $F(x)$ |
| --- | --- |
| $0$ | $-3(1) + 0 = -3$ |
| $x_1$ | $-3\left(-\frac35\right) + 4\left(\frac45\right) = 5$ |
| $x_2$ | $-3\left(\frac35\right) + 4\left(-\frac45\right) = -5$ |
| $2\pi$ | $-3(1) + 4(0) = -3$ |

The three areas are

$$A_1 = F(x_1) - F(0) = 5 - (-3) = 8, \quad A_2 = \left|F(x_2) - F(x_1)\right| = \left|-5 - 5\right| = 10, \quad A_3 = F(2\pi) - F(x_2) = -3 - (-5) = 2.$$

The total area is $A_1 + A_2 + A_3 = 8 + 10 + 2 = \boxed{20}$ square units.

## Rubric Notes

The source prints 40 points, split by the rubric into 16 for the $x$-axis intersections, 8 for the sign test and area split, 8 for the integral and values of $F$, and 8 for the individual areas and the total.

Official solution (from the source PDF, math in KaTeX). Titik potong dengan sumbu-$x$ dicari dari $3\sin x + 4\cos x = 0 \to \tan x = -\frac43$, sehingga ada 2 titik potong di kuadran II dan IV. Kuadran II memberi $\sin x_1 = \frac45$ dan $\cos x_1 = -\frac35$, sedangkan kuadran IV memberi $\sin x_2 = -\frac45$ dan $\cos x_2 = \frac35$. Uji tanda $x = 0 \to y = 4 > 0$ menunjukkan kurva positif pada $[0, x_1)$, negatif pada $(x_1, x_2)$, dan positif pada $(x_2, 2\pi]$, sehingga areanya dipisah menjadi $A_1$, $A_2$, $A_3$.

Dengan $F(x) = -3\cos x + 4\sin x$:

| $x$ | $0$ | $x_1$ | $x_2$ | $2\pi$ |
| --- | --- | --- | --- | --- |
| $F(x)$ | $-3$ | $5$ | $-5$ | $-3$ |

### Luas tiap area

| Area | Perhitungan | Nilai |
| --- | --- | --- |
| $A_1$ | $F(x_1) - F(0) = 5 - (-3)$ | $8$ |
| $A_2$ | $\left|F(x_2) - F(x_1)\right| = \left|-5 - 5\right|$ | $10$ |
| $A_3$ | $F(2\pi) - F(x_2) = -3 - (-5)$ | $2$ |
| Total | $A_1 + A_2 + A_3$ | $20$ |

Rubrik (verbatim):
- Mencari titik potong dengan sumbu-x (max 16):
  - Max 16 poin jika kedua titik potong di [0, 2π] ditemukan dengan cara yang valid, lengkap dengan informasi yang dibutuhkan untuk menghitung F di titik itu. Contoh:
    - tan x = −4/3, titik potong di kuadran II dan IV, dengan sin x dan cos x yang benar beserta tandanya
    - Nilai desimal x1 dan x2
  - 14 poin jika kedua titik potong benar, tetapi nilai atau tanda sin/cos (atau nilai fungsi di titik itu) salah di salah satu titik
  - 12 poin jika hanya satu titik potong yang benar
  - 8 poin jika persamaan = 0 sudah benar, tetapi titik potongnya salah tapi masih ada usaha mencari
  - 4 poin jika persamaan = 0 sudah benar, tetapi titik potongnya tidak dicari
- Menguji tanda dan membagi area (max 8):
  - Max 8 poin jika tanda tiap interval benar dan areanya dipisah menjadi 3 bagian.
  - 5 poin jika pembagian areanya benar tetapi tandanya salah
  - 4 poin jika titik potong sudah salah sehingga intervalnya ikut salah, tapi caranya benar
  - 2 poin jika intervalnya tidak dibagi
- Integral dan nilai F (max 8):
  - Max 8 poin jika integralnya benar dan nilainya di batas tiap area benar
  - 7 poin jika integralnya benar tetapi ada satu nilai yang salah hitung
  - 6 poin jika titik potong sudah salah, tetapi integralnya benar dan nilai F dihitung dengan benar di batas yang salah tersebut
  - 4 poin jika integralnya salah, tapi evaluasi batasnya konsisten dengan integral tersebut
- Luas tiap area dan total luas (max 8):
  - Max 8 poin jika area di bawah sumbu-x diberi nilai mutlak dan totalnya benar.
  - 6 poin jika batas area sudah salah (dari titik potong yang salah), tetapi penerapan nilai mutlak, luas tiap area, dan penjumlahannya benar mengikuti batas yang salah tersebut
  - 6 poin jika lupa nilai mutlak pada area negatif
  - 5 poin jika langsung menghitung $\int_0^{2\pi} y\,dx$ tanpa membagi area
  - 5 poin jika nilai F sudah salah tapi susunan luas dan penjumlahannya benar
- Total: 40

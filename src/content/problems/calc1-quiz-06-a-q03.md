---
id: calc1-quiz-06-a-q03
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Kuis 6 Kalkulus 1 (Kode A)
paper_slug: calc1-quiz-06-a
question_number: 3
question_label: 3a-b
points: 45
language: id
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: rubric-verified
rubric_typo_suspected: true
source_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_6_kode_a_v2.pdf (p. 6)
rubric_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_6_kode_a_v2.pdf (p. 6-9)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (13 Nov 2026), which falls in the 2026/2027 odd semester.
- The rubric evaluates the arctan term as -6/3 arctan(x/3), but the denominator x^2+3 needs a = sqrt(3). The correct term is -2 sqrt(3) arctan(x/sqrt(3)).
duplicate_of: calc1-quiz-06-b-q03
also_appeared_in:
- calc1-quiz-06-b-q03
---

## Problem

3. [45 poin] Perhatikan fungsi berikut:

$$f(x) = \frac{x^5+x^4+6x^3-6x^2+6x-9}{x^2(x^2+3)}$$

a. Ubah $f(x)$ menjadi bentuk pecahan parsial.

b. Tentukan $\int f(x)\,dx$.

## Hint

The numerator has higher degree than the denominator, so divide first. Then decompose the remainder over the repeated linear factor $x^2$ and the irreducible quadratic $x^2+3$ as $\dfrac{A}{x} + \dfrac{B}{x^2} + \dfrac{Cx+D}{x^2+3}$, and integrate each piece separately.

## Solution

**Part a.** The numerator has degree 5 and the denominator degree 4, so divide first:

$$x^5+x^4+6x^3-6x^2+6x-9 = (x+1)\,x^2(x^2+3) + 3x^3-9x^2+6x-9,$$

so

$$f(x) = x + 1 + \frac{3x^3-9x^2+6x-9}{x^2(x^2+3)}.$$

Set

$$\frac{3x^3-9x^2+6x-9}{x^2(x^2+3)} = \frac{A}{x} + \frac{B}{x^2} + \frac{Cx+D}{x^2+3}.$$

Clearing denominators,

$$3x^3-9x^2+6x-9 = A x(x^2+3) + B(x^2+3) + (Cx+D)x^2 = (A+C)x^3 + (B+D)x^2 + 3Ax + 3B.$$

Comparing coefficients,

$$A + C = 3, \qquad B + D = -9, \qquad 3A = 6, \qquad 3B = -9.$$

Solving, $A = 2$, $B = -3$, $C = 1$ and $D = -6$, so

$$f(x) = \boxed{x + 1 + \frac{2}{x} - \frac{3}{x^2} + \frac{x-6}{x^2+3}}.$$

**Part b.** Integrate term by term:

$$\int f(x)\,dx = \frac{x^2}{2} + x + 2\ln|x| + \frac{3}{x} + \int \frac{x-6}{x^2+3}\,dx.$$

For the remaining integral, split it:

$$\int \frac{x-6}{x^2+3}\,dx = \int \frac{x}{x^2+3}\,dx - 6\int \frac{dx}{x^2+3}.$$

With $u = x^2+3$ and $du = 2x\,dx$, the first piece is $\dfrac{1}{2}\ln(x^2+3)$. The second uses $\int \dfrac{dx}{x^2+a^2} = \dfrac{1}{a}\arctan\dfrac{x}{a}$ with $a = \sqrt{3}$:

$$-6\int \frac{dx}{x^2+3} = -\frac{6}{\sqrt{3}}\arctan\frac{x}{\sqrt{3}} = -2\sqrt{3}\arctan\frac{x}{\sqrt{3}}.$$

Combining everything,

$$\int f(x)\,dx = \boxed{\frac{x^2}{2} + x + 2\ln|x| + \frac{3}{x} + \frac{1}{2}\ln(x^2+3) - 2\sqrt{3}\arctan\frac{x}{\sqrt{3}} + C}.$$

## Rubric Notes

Official answer (verbatim from the rubric, math in KaTeX):

- **a.**
  - $\dfrac{x^5+x^4+6x^3-6x^2+6x-9}{x^2(x^2+3)} = x + 1 + \dfrac{3x^3-9x^2+6x-9}{x^2(x^2+3)}$
  - Dengan dekomposisi pecahan parsial: $\dfrac{3x^3-9x^2+6x-9}{x^2(x^2+3)} = \dfrac{A}{x} + \dfrac{B}{x^2} + \dfrac{Cx+D}{x^2+3}$
  - $\dfrac{Ax(x^2+3)+B(x^2+3)+(Cx+D)x^2}{x^2(x^2+3)} = \dfrac{(A+C)x^3+(B+D)x^2+3Ax+3B}{x^2(x^2+3)} = \dfrac{3x^3-9x^2+6x-9}{x^2(x^2+3)}$
  - $(A+C)x^3 = 3x^3$, $(B+D)x^2 = -9x^2$, $3Ax = 6x$, $3B = -9$
  - $A = 2$, $B = -3$, $C = 1$, $D = -6$
  - Sehingga: $\dfrac{x^5+x^4+6x^3-6x^2+6x-9}{x^2(x^2+3)} = x + 1 + \dfrac{2}{x} + \dfrac{-3}{x^2} + \dfrac{x-6}{x^2+3}$
- **b.**
  - $\int f(x)\,dx = \int x + 1 + \dfrac{2}{x} + \dfrac{-3}{x^2} + \dfrac{x-6}{x^2+3}\,dx$
  - $= \dfrac{x^2}{2} + x + 2\ln|x| + \dfrac{3}{x} + \int \dfrac{x-6}{x^2+3}\,dx$
  - $\int \dfrac{x-6}{x^2+3}\,dx = \int \dfrac{x}{x^2+3}\,dx + \int \dfrac{-6}{x^2+3}\,dx$
  - $\int \dfrac{-6}{x^2+3}\,dx = \dfrac{-6}{3}\arctan\left(\dfrac{x}{3}\right)$
  - Dengan subtitusi $u = x^2+3 \to du = 2x\,dx$, $\int \dfrac{x}{x^2+3}\,dx = \dfrac{1}{2}\ln(x^2+3)$
  - $\int \dfrac{x-6}{x^2+3}\,dx = \dfrac{1}{2}\ln(x^2+3) + \dfrac{-6}{3}\arctan\left(\dfrac{x}{3}\right)$
  - Final answer as printed: $\dfrac{x^2}{2} + x + 2\ln|x| + \dfrac{3}{x} + \dfrac{1}{2}\ln(x^2+3) - \dfrac{6}{3}\arctan\left(\dfrac{x}{3}\right) + C$

[Verification Note: the rubric evaluates $\int \frac{-6}{x^2+3}\,dx$ as $-\frac{6}{3}\arctan\frac{x}{3}$. Since $\int \frac{dx}{x^2+a^2} = \frac{1}{a}\arctan\frac{x}{a}$ with $a = \sqrt{3}$, the correct value is $-\frac{6}{\sqrt{3}}\arctan\frac{x}{\sqrt{3}} = -2\sqrt{3}\arctan\frac{x}{\sqrt{3}}$. The printed coefficient $-6/3$ and the argument $x/3$ are both affected. Everything else in the rubric matches, and the corrected final answer was confirmed with SymPy.]

Grading breakdown (verbatim, Indonesian):

- **a. Pembagian polinomial (8)**
  - Max 8 poin jika memperoleh hasil bagi $x + 1$ dan sisa $3x^3 - 9x^2 + 6x - 9$ dengan benar
  - 8 poin tetap diberikan jika tidak membagi, tetapi menyertakan suku $Ex + F$ pada bentuk dekomposisi dan memperoleh $E = 1$, $F = 1$
  - 6 poin jika hasil bagi benar, tetapi ada salah hitung kecil pada sisa (misalnya satu suku salah)
  - 4 poin jika sudah berusaha membagi, tetapi hasil bagi salah
  - 0 poin jika tidak membagi dan langsung mendekomposisi
- **a. Bentuk dekomposisi dan persamaan (5)**
  - Max 5 poin jika memilih bentuk $A/x + B/x^2 + (Cx + D)/(x^2+3)$ dan menulis persamaan $\frac{Ax(x^2+3)+B(x^2+3)+(Cx+D)x^2}{x^2(x^2+3)} = \frac{3x^3-9x^2+6x-9}{x^2(x^2+3)}$ dengan benar
  - 4 poin jika bentuk dekomposisi benar, tetapi ada salah tulis kecil pada persamaan
  - 3 poin jika bentuk dekomposisi benar, tetapi persamaan yang dibuat salah
  - 2 poin jika bentuk dekomposisi kurang tepat (misalnya suku $B/x^2$ tidak ada, atau pembilang $x^2+3$ hanya konstanta)
- **a. Nilai A, B, C, D dan hasil dekomposisi (12)**
  - Max 12 poin jika memperoleh $A = 2$, $B = -3$, $C = 1$, $D = -6$ dan menulis hasil dekomposisi dengan tepat
  - 11 poin jika sisa pembagian salah dari tahap sebelumnya, tetapi sistem persamaannya diselesaikan dengan benar
  - 10 poin jika $A$, $B$, $C$, $D$ benar, tetapi salah tulis saat menulis ulang hasil dekomposisi
  - 9 poin jika satu dari $A$, $B$, $C$, $D$ salah karena salah hitung
  - 7 poin jika dua dari $A$, $B$, $C$, $D$ salah karena salah hitung
  - 5 poin jika persamaan koefisien sudah disusun dengan benar, tetapi tiga atau lebih nilai salah
- **b. Integral $(x + 1) + \left(\dfrac{2}{x}\right) + \left(\dfrac{-3}{x^2}\right)$ [2 tiap bagian] (6)**
  - Max 2 poin untuk tiap bagian yang benar
  - 2 poin tetap diberikan jika koefisien dari bagian a salah, tetapi diintegralkan dengan benar
  - 1 poin untuk bagian yang rumusnya benar, tetapi salah hitung atau salah tanda
- **b. Integral $\dfrac{x-6}{x^2+3}$ [1+4+4 poin] (9)**
  - 1 poin jika memecah menjadi $\int \dfrac{x}{x^2+3}\,dx + \int \dfrac{-6}{x^2+3}\,dx$
  - Bagian $\int \dfrac{x}{x^2+3}\,dx$, max 4 poin jika hasilnya benar
    - 3 poin jika kesalahan kecil
    - 1 poin jika rumusnya salah
  - Bagian $\int \dfrac{-6}{x^2+3}\,dx$, max 4 poin jika hasilnya benar
    - 3 poin jika kesalahan kecil
    - 1 poin jika rumusnya salah
  - Poin penuh tetap diberikan jika $C$ atau $D$ dari bagian a salah, tetapi suku ini diintegralkan dengan benar
- **b. Hasil akhir (5)**
  - Max 5 poin jika hasil akhir benar atau bentuk ekuivalennya
  - 4 poin jika hasil akhir tepat, tetapi lupa $+C$
  - 4 poin jika salah hanya karena kesalahan dari tahap sebelumnya, tetapi penggabungan benar
  - 3 poin jika tiap suku sudah benar, tetapi salah tulis atau salah tanda saat digabungkan
  - 1 poin jika masih ada suku yang belum diintegralkan
- **Total:** 45

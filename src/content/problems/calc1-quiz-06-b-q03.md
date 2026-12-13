---
id: calc1-quiz-06-b-q03
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Kuis 6 Kalkulus 1 (Kode B)
paper_slug: calc1-quiz-06-b
question_number: 3
question_label: '3'
points: 45
language: id
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: rubric-verified
source_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_6_kode_b_v2.pdf (p. 6)
rubric_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_6_kode_b_v2.pdf (pp. 6-9)
has_diagram: false
has_illegible: false
audit_notes:
- Rubric-only unit. The statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.
- Academic year and term inferred from the printed date (13 Nov 2026), which falls in the 2026/2027 odd semester.
- Multi-part problem. Parts a and b share one setup and are kept in a single file.
- The square-root signs in the rubric answer are drawn as vector paths rather than text glyphs. The PDF drawing objects confirm that the printed answer is 3/sqrt(3) arctan(x/sqrt(3)), equal to sqrt(3) arctan(x/sqrt(3)), not 3/3 arctan(x/3).
duplicate_of: null
also_appeared_in:
- calc1-quiz-06-a-q03
---

## Problem

3. [45 poin] Perhatikan fungsi berikut:

$$f(x) = \frac{2x^5 - x^4 + 11x^3 + 6x^2 + 9x + 18}{x^2(x^2+3)}$$

a. Ubah $f(x)$ menjadi bentuk pecahan parsial.

b. Tentukan $\int f(x)\,dx$.

## Hint

The numerator has higher degree than the denominator, so divide first. For the remainder use $\frac{A}{x} + \frac{B}{x^2} + \frac{Cx+D}{x^2+3}$ because $x^2$ is a repeated factor and $x^2+3$ is an irreducible quadratic. In part b, split $\frac{2x+3}{x^2+3}$ into a log part (the $2x$ term) and an arctan part (the constant term).

## Solution

The numerator has degree 5 and the denominator $x^4 + 3x^2$ has degree 4, so divide first:

$$(2x^5 - x^4 + 11x^3 + 6x^2 + 9x + 18) \div (x^4 + 3x^2).$$

The leading term $2x^5/x^4 = 2x$ contributes $2x(x^4+3x^2) = 2x^5 + 6x^3$, leaving $-x^4 + 5x^3 + 6x^2 + 9x + 18$. The next term $-x^4/x^4 = -1$ contributes $-(x^4+3x^2)$, leaving $5x^3 + 9x^2 + 9x + 18$. So

$$f(x) = 2x - 1 + \frac{5x^3+9x^2+9x+18}{x^2(x^2+3)}.$$

For the remainder, the repeated factor $x^2$ contributes two terms and the irreducible quadratic $x^2+3$ contributes a linear numerator:

$$\frac{5x^3+9x^2+9x+18}{x^2(x^2+3)} = \frac{A}{x} + \frac{B}{x^2} + \frac{Cx+D}{x^2+3}.$$

Multiply by $x^2(x^2+3)$:

$$5x^3+9x^2+9x+18 = Ax(x^2+3) + B(x^2+3) + (Cx+D)x^2$$

$$= (A+C)x^3 + (B+D)x^2 + 3Ax + 3B.$$

Comparing coefficients,

$$A+C = 5, \qquad B+D = 9, \qquad 3A = 9, \qquad 3B = 18,$$

so $A = 3$, $B = 6$, $C = 2$, $D = 3$, and

$$f(x) = \boxed{2x - 1 + \frac{3}{x} + \frac{6}{x^2} + \frac{2x+3}{x^2+3}}.$$

Integrate term by term:

$$\int f(x)\,dx = x^2 - x + 3\ln|x| - \frac{6}{x} + \int \frac{2x+3}{x^2+3}\,dx.$$

Split the last integral:

$$\int \frac{2x+3}{x^2+3}\,dx = \int \frac{2x}{x^2+3}\,dx + \int \frac{3}{x^2+3}\,dx.$$

With $u = x^2+3$, $du = 2x\,dx$,

$$\int \frac{2x}{x^2+3}\,dx = \int \frac{du}{u} = \ln u = \ln(x^2+3).$$

With $x = \sqrt{3}\tan\varphi$, $dx = \sqrt{3}\sec^2\varphi\,d\varphi$ and $x^2+3 = 3\sec^2\varphi$,

$$\int \frac{3}{x^2+3}\,dx = \int \frac{3\sqrt{3}\sec^2\varphi}{3\sec^2\varphi}\,d\varphi = \sqrt{3}\,\varphi = \sqrt{3}\arctan\left(\frac{x}{\sqrt{3}}\right).$$

Combining,

$$\int f(x)\,dx = \boxed{x^2 - x + 3\ln|x| - \frac{6}{x} + \ln(x^2+3) + \sqrt{3}\arctan\left(\frac{x}{\sqrt{3}}\right) + C}.$$

Since $\sqrt{3} = 3/\sqrt{3}$ is the form printed in the rubric, the two answers agree. As a check, differentiating this result with SymPy reproduces $f(x)$.

## Rubric Notes

Official solution (verbatim from the rubric, math in KaTeX):

a. $\dfrac{2x^5-x^4+11x^3+6x^2+9x+18}{x^2(x^2+3)} = 2x-1+\dfrac{5x^3+9x^2+9x+18}{x^2(x^2+3)}$

Dengan dekomposisi pecahan parsial:

$$\frac{5x^3+9x^2+9x+18}{x^2(x^2+3)} = \frac{A}{x} + \frac{B}{x^2} + \frac{Cx+D}{x^2+3}$$

$$= \frac{Ax(x^2+3)+B(x^2+3)+(Cx+D)x^2}{x^2(x^2+3)} = \frac{(A+C)x^3+(B+D)x^2+3Ax+3B}{x^2(x^2+3)} = \frac{5x^3+9x^2+9x+18}{x^2(x^2+3)}$$

$$(A+C)x^3 = 5x^3, \qquad (B+D)x^2 = 9x^2, \qquad 3Ax = 9x, \qquad 3B = 18$$

Maka didapatkan hasil $A = 3$, $B = 6$, $C = 2$, $D = 3$. Sehingga

$$\frac{2x^5-x^4+11x^3+6x^2+9x+18}{x^2(x^2+3)} = 2x-1+\frac{3}{x}+\frac{6}{x^2}+\frac{2x+3}{x^2+3}$$

b. $\int f(x)\,dx = \int \left(2x-1+\dfrac{3}{x}+\dfrac{6}{x^2}+\dfrac{2x+3}{x^2+3}\right)dx = x^2-x+3\ln|x|-\dfrac{6}{x}+\int\dfrac{2x+3}{x^2+3}\,dx$

$$\int \frac{2x+3}{x^2+3}\,dx = \int \frac{2x}{x^2+3}\,dx + \int \frac{3}{x^2+3}\,dx$$

$$\int \frac{3}{x^2+3}\,dx = \frac{3}{\sqrt{3}}\arctan\left(\frac{x}{\sqrt{3}}\right)$$

Dengan substitusi $u = x^2+3 \to du = 2x\,dx$

$$\int \frac{2x}{x^2+3}\,dx = \int \frac{1}{u}\,du = \ln u = \ln(x^2+3)$$

$$\int \frac{2x+3}{x^2+3}\,dx = \ln(x^2+3) + \frac{3}{\sqrt{3}}\arctan\left(\frac{x}{\sqrt{3}}\right)$$

$$\int \left(2x-1+\frac{3}{x}+\frac{6}{x^2}+\frac{2x+3}{x^2+3}\right)dx = x^2-x+3\ln|x|-\frac{6}{x}+\ln(x^2+3)+\frac{3}{\sqrt{3}}\arctan\left(\frac{x}{\sqrt{3}}\right)+C$$

Grading breakdown (verbatim, Indonesian):

- **a. Pembagian polinomial (8)**
  - Max 8 poin jika memperoleh hasil bagi $2x-1$ dan sisa $5x^3+9x^2+9x+18$ dengan benar
  - 8 poin tetap diberikan jika tidak membagi, tetapi menyertakan suku $Ex+F$ pada bentuk dekomposisi dan memperoleh $E = 2$, $F = -1$
  - 6 poin jika hasil bagi benar, tetapi ada salah hitung kecil pada sisa (misalnya satu suku salah)
  - 4 poin jika sudah berusaha membagi, tetapi hasil bagi salah
  - 0 poin jika tidak membagi dan langsung mendekomposisi
- **a. Bentuk dekomposisi dan persamaan (5)**
  - Max 5 poin jika memilih bentuk $A/x + B/x^2 + (Cx+D)/(x^2+3)$ dan menulis persamaan $\frac{Ax(x^2+3)+B(x^2+3)+(Cx+D)x^2}{x^2(x^2+3)} = \frac{5x^3+9x^2+9x+18}{x^2(x^2+3)}$ dengan benar
  - 4 poin jika bentuk dekomposisi benar, tetapi ada salah tulis kecil pada persamaan
  - 3 poin jika bentuk dekomposisi benar, tetapi persamaan yang dibuat salah
  - 2 poin jika bentuk dekomposisi kurang tepat (misalnya suku $B/x^2$ tidak ada, atau pembilang $x^2+3$ hanya konstanta)
- **a. Nilai A, B, C, D dan hasil dekomposisi (12)**
  - Max 12 poin jika memperoleh $A = 3$, $B = 6$, $C = 2$, $D = 3$ dan menulis hasil dekomposisi dengan tepat
  - 11 poin jika sisa pembagian salah dari tahap sebelumnya, tetapi sistem persamaannya diselesaikan dengan benar
  - 10 poin jika $A$, $B$, $C$, $D$ benar, tetapi salah tulis saat menulis ulang hasil dekomposisi
  - 9 poin jika satu dari $A$, $B$, $C$, $D$ salah karena salah hitung
  - 7 poin jika dua dari $A$, $B$, $C$, $D$ salah karena salah hitung
  - 5 poin jika persamaan koefisien sudah disusun dengan benar, tetapi tiga atau lebih nilai salah
- **b. Integral $(2x-1) + (3/x) + (6/x^2)$ [2 tiap bagian] (6)**
  - Max 2 poin untuk tiap bagian yang benar
  - 2 poin tetap diberikan jika koefisien dari bagian a salah, tetapi diintegralkan dengan benar
  - 1 poin untuk bagian yang rumusnya benar, tetapi salah hitung atau salah tanda
- **b. Integral $\frac{2x+3}{x^2+3}$ [1+4+4 poin] (9)**
  - 1 poin jika memecah menjadi $\int \frac{2x}{x^2+3}\,dx + \int \frac{3}{x^2+3}\,dx$
  - Bagian $\int \frac{2x}{x^2+3}\,dx$, max 4 poin jika hasilnya benar
    - 3 poin jika kesalahan kecil
    - 1 poin jika rumusnya salah
  - Bagian $\int \frac{3}{x^2+3}\,dx$, max 4 poin jika hasilnya benar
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

The official answers were re-checked with SymPy. The decomposition $2x-1+\frac{3}{x}+\frac{6}{x^2}+\frac{2x+3}{x^2+3}$ equals $f(x)$, and $\frac{d}{dx}\left[x^2-x+3\ln x-\frac{6}{x}+\ln(x^2+3)+\sqrt{3}\arctan\left(\frac{x}{\sqrt{3}}\right)\right] = f(x)$ for $x > 0$.

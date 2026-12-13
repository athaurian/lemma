---
id: calc1-quiz-05-b-q03
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Kuis 5 Kalkulus 1 (Kode B)
paper_slug: calc1-quiz-05-b
question_number: 3
question_label: '3'
points: 20
language: id
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_b.pdf (p. 5)
rubric_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_b.pdf (p. 5-6)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (6 Nov 2026), which falls in the 2026/2027 odd semester.
- The square root in the denominator is drawn as a vector path in the PDF, not text. It was confirmed from the page drawings in the statement, the solution, and the rubric, and from the fractional exponents $x^{3/2}$, $x^{1/2}$, $x^{-1/2}$ in the official solution.
duplicate_of: null
also_appeared_in:
- calc1-quiz-05-a-q03
---

## Problem

3. [20 poin] Tentukan hasil integral berikut:

$$\int \frac{(x+2)^2}{\sqrt{x}} \, dx$$

## Hint

Split the fraction as $\frac{(x+2)^2}{\sqrt{x}} = x^{3/2} + 4x^{1/2} + 4x^{-1/2}$, then apply the power rule to each term.

## Solution

Expand the numerator and divide term by term:

$$\frac{(x+2)^2}{\sqrt{x}} = \frac{x^2+4x+4}{\sqrt{x}} = x^{3/2} + 4x^{1/2} + 4x^{-1/2}.$$

Integrating with the power rule,

$$\int \left(x^{3/2} + 4x^{1/2} + 4x^{-1/2}\right) dx = \boxed{\frac{2}{5}x^{5/2} + \frac{8}{3}x^{3/2} + 8x^{1/2} + C}.$$

Differentiating the result returns $x^{3/2} + 4x^{1/2} + 4x^{-1/2}$, which matches the rewritten integrand.

## Rubric Notes

Official solution (from the rubric, math in KaTeX):

- Ubah bentuk menjadi:
  $\frac{(x+2)^2}{\sqrt{x}} = \frac{x^2+4x+4}{\sqrt{x}} = \frac{x^2}{\sqrt{x}} + \frac{4x}{\sqrt{x}} + \frac{4}{\sqrt{x}} = x^{3/2} + 4x^{1/2} + 4x^{-1/2}$
- Sehingga:
  $\int \frac{(x+2)^2}{\sqrt{x}} \, dx = \int \left(x^{3/2} + 4x^{1/2} + 4x^{-1/2}\right) dx$
- $= \frac{2}{5}x^{5/2} + \frac{8}{3}x^{3/2} + 8\sqrt{x} + C$

Grading breakdown (verbatim, Indonesian):

- **Penyederhanaan bentuk fungsi (8)**
  - Max 8 poin jika penjabaran benar
  - 6 poin jika penjabaran benar, tetapi satu suku salah
  - 4 poin jika penjabaran $(x+2)^2$ salah tapi pembagian dengan $\sqrt{x}$ benar
  - 2 poin jika sudah berusaha menyederhanakan, tetapi bentuk yang diperoleh salah
- **Pengintegralan tiap suku (3 poin tiap suku, max 9)**
  - Max 3 poin jika aturan pangkat digunakan dengan benar dan hasil pengintegralannya benar
  - 2 poin diberikan untuk suku yang bentuk pangkatnya salah dari tahap sebelumnya, tetapi diintegralkan dengan benar
  - 2 poin untuk tiap suku yang aturan pangkatnya benar, tetapi salah hitung koefisien atau pangkat
  - 1 poin untuk tiap suku yang rumus pengintegralannya salah
- **Hasil akhir (3)**
  - Max 3 poin jika hasil akhir benar atau bentuk ekuivalennya
  - 2.5 poin jika hasil akhir tepat, tetapi lupa $+C$
  - 2 poin jika pengintegralan tiap suku benar, tetapi salah tulis saat digabungkan
  - 2 poin jika salah hanya karena kesalahan dari tahap sebelumnya
- **Total:** 20

The official final answer was re-checked with SymPy: $\int \frac{(x+2)^2}{\sqrt{x}}\,dx = \frac{2}{5}x^{5/2} + \frac{8}{3}x^{3/2} + 8x^{1/2}$ (up to the constant $C$).

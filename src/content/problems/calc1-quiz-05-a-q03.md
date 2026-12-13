---
id: calc1-quiz-05-a-q03
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Kuis 5 Kalkulus 1 (Kode A)
paper_slug: calc1-quiz-05-a
question_number: 3
question_label: '3'
points: 20
language: id
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_a.pdf (p. 5)
rubric_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_a.pdf (p. 5-6)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (6 Nov 2026), which falls in the 2026/2027 odd semester.
- The square root in the denominator is a drawn radical path, not a text glyph, so it is absent from the plain text layer. The vector path and the rubric's exponent forms x^{3/2}, x^{1/2}, x^{-1/2} both confirm it.
- Page 9 of the rubric PDF only notes that table formulas may be used without derivation, and its integral table is an embedded image with no text layer. It contains no problem statement or solution.
duplicate_of: calc1-quiz-05-b-q03
also_appeared_in:
- calc1-quiz-05-b-q03
---

## Problem

3. [20 poin] Tentukan hasil integral berikut:

$$\int \frac{(x+3)^2}{\sqrt{x}}\, dx$$

## Hint

Expand the numerator and divide each term by $\sqrt{x} = x^{1/2}$, so every term becomes a power of $x$ and the power rule applies directly.

## Solution

Expand the numerator and rewrite each term with a fractional exponent:

$$\frac{(x+3)^2}{\sqrt{x}} = \frac{x^2+6x+9}{\sqrt{x}} = \frac{x^2}{\sqrt{x}} + \frac{6x}{\sqrt{x}} + \frac{9}{\sqrt{x}} = x^{3/2} + 6x^{1/2} + 9x^{-1/2}.$$

Integrating term by term with the power rule,

$$\int \frac{(x+3)^2}{\sqrt{x}}\, dx = \int \left(x^{3/2} + 6x^{1/2} + 9x^{-1/2}\right) dx = \boxed{\frac{2}{5}x^{5/2} + 4x^{3/2} + 18x^{1/2} + C}.$$

The last term can also be written as $18\sqrt{x}$.

## Rubric Notes

Official answer (verbatim from the rubric, math in KaTeX):

- Ubah bentuk menjadi:
- $\dfrac{(x+3)^2}{\sqrt{x}} = \dfrac{x^2+6x+9}{\sqrt{x}} = \dfrac{x^2}{\sqrt{x}} + \dfrac{6x}{\sqrt{x}} + \dfrac{9}{\sqrt{x}} = x^{3/2} + 6x^{1/2} + 9x^{-1/2}$
- Sehingga:
- $\int \dfrac{(x+3)^2}{\sqrt{x}}\, dx = \int \left(x^{3/2} + 6x^{1/2} + 9x^{-1/2}\right) dx$
- $= \frac{2}{5}x^{5/2} + 4x^{3/2} + 18\sqrt{x} + C$

Grading breakdown (verbatim, Indonesian):

- **Penyederhanaan bentuk fungsi (8)**
  - Max 8 poin jika penjabaran benar
  - 6 poin jika penjabaran benar, tetapi satu suku salah
  - 4 poin jika penjabaran $(x+3)^2$ salah tapi pembagian dengan $\sqrt{x}$ benar
  - 2 poin jika sudah berusaha menyederhanakan, tetapi bentuk yang diperoleh salah
- **Pengintegralan tiap suku (3 poin tiap suku) (9)**
  - Max 3 poin jika aturan pangkat digunakan dengan benar dan hasil pengintegralannya benar
  - 2 poin diberikan untuk suku yang bentuk pangkatnya salah dari tahap sebelumnya, tetapi diintegralkan dengan benar
  - 2 poin untuk tiap suku yang aturan pangkatnya benar, tetapi salah hitung koefisien atau pangkat
  - 1 poin untuk tiap suku yang rumus pengintegralannya salah
- **Hasil akhir (3)**
  - Max 3 poin jika hasil akhir benar atau bentuk ekuivalennya
  - 2.5 poin jika hasil akhir tepat, tetapi lupa $+ C$
  - 2 poin jika pengintegralan tiap suku benar, tetapi salah tulis saat digabungkan
  - 2 poin jika salah hanya karena kesalahan dari tahap sebelumnya
- **Total:** 20

The official final answer was re-checked with SymPy: $\frac{d}{dx}\left(\frac{2}{5}x^{5/2} + 4x^{3/2} + 18\sqrt{x}\right) = \frac{(x+3)^2}{\sqrt{x}}$.

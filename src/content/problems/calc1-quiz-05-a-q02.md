---
id: "calc1-quiz-05-a-q02"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 5 Kalkulus 1 (Kode A)"
paper_slug: "calc1-quiz-05-a"
question_number: 2
question_label: "2"
points: 15
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_a.pdf (p. 3)"
rubric_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_a.pdf (p. 3-4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (6 Nov 2026), which falls in the 2026/2027 odd semester."
  - "The square root in the denominator is a drawn radical path, not a text glyph, so it is absent from the plain text layer. The vector path and the rubric's answer 2√u both confirm it."
  - "Page 9 of the rubric PDF only notes that table formulas may be used without derivation, and its integral table is an embedded image with no text layer. It contains no problem statement or solution."
---

## Problem

2. [15 poin] Tentukan hasil integral berikut:

$$\int \frac{\cos x}{\sqrt{1+\sin x}}\, dx$$

## Hint

Substitute $u = 1 + \sin x$, because its derivative $\cos x$ is the numerator.

## Solution

Let $u = 1 + \sin x$. Then $du = \cos x \, dx$, and the integral becomes

$$\int \frac{\cos x}{\sqrt{1+\sin x}}\, dx = \int \frac{1}{\sqrt{u}}\, du = 2\sqrt{u} + C = \boxed{2\sqrt{1+\sin x} + C}.$$

Differentiating the answer returns the integrand, $\dfrac{d}{dx}\left(2\sqrt{1+\sin x}\right) = \dfrac{\cos x}{\sqrt{1+\sin x}}$.

## Rubric Notes

Official answer (verbatim from the rubric, math in KaTeX):

- Gunakan Substitusi dengan $u = 1 + \sin x$, sehingga:
- $u = 1 + \sin x$
- $du = \cos x \, dx$
- $\int \dfrac{\cos x}{\sqrt{1+\sin x}}\, dx = \int \dfrac{\cos x}{\sqrt{u}} \cdot \dfrac{1}{\cos x}\, du$
- $= \int \dfrac{1}{\sqrt{u}}\, du = 2\sqrt{u} + C$
- $= 2\sqrt{1+\sin x} + C$

Grading breakdown (verbatim, Indonesian):

- **Pemilihan $u$ dan turunanya (4)**
  - Max 4 poin jika memilih $u = 1 + \sin x$ dan menentukan $du = \cos x \, dx$ dengan tepat
  - 4 poin tetap diberikan jika memilih $u = \sin x$ dengan $du = \cos x \, dx$
  - 3 poin jika $u$ tepat, tetapi ada kesalahan kecil pada $du$
  - 1 poin jika sudah berusaha menggunakan substitusi, tetapi pemilihan $u$ tidak tepat
- **Subtitusi ke bentuk $u$ (5)**
  - Max 5 poin jika integral berubah menjadi $\int \frac{1}{\sqrt{u}}\, du$ dengan tepat
  - 4 poin diberikan jika $du$ dari bagian sebelumnya salah, tetapi substitusi dilakukan dengan benar
  - 3 poin jika substitusi dilakukan, tetapi bentuknya salah (misalnya $\cos x$ tidak hilang, atau akar hilang menjadi $\int 1/u \, du$)
  - 3 poin jika lupa mengubah $dx$ menjadi $du$
- **Pengintegralan (6)**
  - Max 6 poin jika memperoleh hasil akhir yang tepat atau ekuivalen
  - 5 poin jika hasil akhir tepat, tetapi lupa $+ C$
  - 4 poin jika salah hanya karena kesalahan dari bagian sebelumnya, tetapi pengintegralan dan substitusi balik benar
  - 4 poin jika salah hitung sedikit (misal salah tanda)
  - 3 poin jika hasil integral benar, tetapi belum dikembalikan ke variabel $x$
  - 2 poin jika rumus pengintegralan yang digunakan salah
- **Total:** 15

The official final answer was re-checked with SymPy: $\frac{d}{dx}\left(2\sqrt{1+\sin x}\right) = \frac{\cos x}{\sqrt{1+\sin x}}$.

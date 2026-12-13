---
id: "calc1-quiz-06-b-q01"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 6 Kalkulus 1 (Kode B)"
paper_slug: "calc1-quiz-06-b"
question_number: 1
question_label: "1"
points: 25
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_6_kode_b_v2.pdf (p. 1)"
rubric_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_6_kode_b_v2.pdf (pp. 1-2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit. The statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (13 Nov 2026), which falls in the 2026/2027 odd semester."
---

## Problem

1. [25 poin] Tentukan hasil integral berikut:

$$\int \frac{\tan^3 x}{\cos^2 x}\,dx$$

## Hint

Rewrite $\dfrac{1}{\cos^2 x}$ as $\sec^2 x$ so the integral becomes $\int \tan^3 x \, \sec^2 x \, dx$, then substitute $u = \tan x$ because $du = \sec^2 x \, dx$.

## Solution

Write the integrand with secant:

$$\int \frac{\tan^3 x}{\cos^2 x}\,dx = \int \tan^3 x \, \sec^2 x \, dx.$$

Let $u = \tan x$. Then

$$du = \sec^2 x \, dx,$$

so the whole remaining factor is exactly $du$:

$$\int \tan^3 x \, \sec^2 x \, dx = \int u^3 \, du = \frac{u^4}{4} + C = \boxed{\frac{\tan^4 x}{4} + C}.$$

As a check, $\dfrac{d}{dx}\left(\dfrac{\tan^4 x}{4}\right) = \tan^3 x \, \sec^2 x$, which matches the integrand.

## Rubric Notes

Official solution (verbatim from the rubric, math in KaTeX):

- $\int \dfrac{\tan^3 x}{\cos^2 x}\,dx = \int \tan^3 x \, \sec^2 x \, dx$
- Gunakan Substitusi dengan $u = \tan x$, sehingga $du = \sec^2 x \, dx$
- $\int u^3 \, du = \dfrac{1}{4}u^4 = \dfrac{\tan^4 x}{4} + C$

Grading breakdown (verbatim, Indonesian):

- **Transformasi bentuk trigonometri (7)**
  - Max 7 poin jika mengubah $1/\cos^2 x$ menjadi $\sec^2 x$ sehingga diperoleh $\int \tan^3 x \, \sec^2 x \, dx$
  - 7 poin tetap diberikan jika memakai cara lain yang valid
  - 5 poin jika identitas tepat, tetapi ada salah tulis pangkat atau bentuk
  - 3 poin jika sudah berusaha mengubah bentuk, tetapi tidak mendapat bentuk yang lebih sederhana
- **Substitusi ke bentuk u (9)**
  - Max 9 poin jika memilih $u = \tan x$, menentukan $du = \sec^2 x \, dx$, dan mengubah integral menjadi $\int u^3 \, du$
  - 9 poin tetap diberikan untuk cara lain yang dikerjakan dengan benar
  - 7 poin jika $u$ tepat, tetapi ada kesalahan kecil pada $du$
  - 5 poin jika $u$ tepat, tetapi lupa mengubah $dx$ menjadi $du$ ($\sec^2 x$ masih tertinggal)
  - 3 poin jika sudah berusaha substitusi, tetapi pemilihan $u$ tidak tepat
- **Pengintegralan (5)**
  - Max 5 poin jika aturan pangkat dipakai dengan benar sehingga diperoleh $u^4/4$
  - 4 poin tetap diberikan jika bentuk integral salah dari tahap sebelumnya (misalnya $du$ salah), tetapi diintegralkan dengan benar
  - 3 poin jika aturan pangkat benar, tetapi salah hitung koefisien atau pangkat
  - 1 poin jika rumus pengintegralan yang digunakan salah
- **Hasil akhir (4)**
  - Max 4 poin jika hasil akhir benar
  - 3.5 poin jika hasil akhir tepat, tetapi lupa $+C$
  - 3 poin jika salah hanya karena kesalahan dari tahap sebelumnya, tetapi substitusi balik ke $x$ benar
  - 2 poin jika hasil masih dalam variabel $u$
- **Total:** 25

The official final answer was re-checked with SymPy: $\dfrac{d}{dx}\left(\dfrac{\tan^4 x}{4}\right) = \tan^3 x \, \sec^2 x$.

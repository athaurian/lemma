---
id: "calc1-quiz-05-a-q04"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 5 Kalkulus 1 (Kode A)"
paper_slug: "calc1-quiz-05-a"
question_number: 4
question_label: "4"
points: 30
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_a.pdf (p. 7)"
rubric_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_a.pdf (p. 7-8)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (6 Nov 2026), which falls in the 2026/2027 odd semester."
  - "Page 9 of the rubric PDF only notes that table formulas may be used without derivation, and its integral table is an embedded image with no text layer. It contains no problem statement or solution."
---

## Problem

4. [30 poin] Tentukan hasil integral berikut:

$$\int \sin^5 x \cos^2 x \, dx$$

## Hint

The power of $\sin x$ is odd, so peel off one $\sin x$, convert the remaining even powers with $\sin^2 x = 1 - \cos^2 x$, and substitute $u = \cos x$.

## Solution

Rewrite the integrand with $\sin^2 x = 1 - \cos^2 x$:

$$\sin^5 x \cos^2 x = (\sin^2 x)^2 \cos^2 x \sin x = (1-\cos^2 x)^2 \cos^2 x \sin x.$$

Let $u = \cos x$, so $du = -\sin x \, dx$, that is $\sin x \, dx = -du$. Then

$$\int \sin^5 x \cos^2 x \, dx = \int (1-u^2)^2 u^2 (-du) = -\int (1 - 2u^2 + u^4)u^2 \, du = -\int (u^2 - 2u^4 + u^6)\, du.$$

Integrating term by term,

$$-\int (u^2 - 2u^4 + u^6)\, du = -\frac{u^3}{3} + \frac{2u^5}{5} - \frac{u^7}{7} + C,$$

and substituting back $u = \cos x$,

$$\int \sin^5 x \cos^2 x \, dx = \boxed{-\frac{\cos^3 x}{3} + \frac{2\cos^5 x}{5} - \frac{\cos^7 x}{7} + C}.$$

## Rubric Notes

Official answer (verbatim from the rubric, math in KaTeX):

- Berdasarkan identitas trigonometri: $\sin^5 x \cos^2 x = (1-\cos^2 x)^2 \cos^2 x \sin x$
- Gunakan Substitusi dengan $u = \cos x$, sehingga:
- $u = \cos x \to du = -\sin x \, dx$
- $\int \sin^5 x \cos^2 x \, dx = \int (1-\cos^2 x)^2 \cos^2 x \sin x \, dx$
- $= \int (1-u^2)^2 u^2 \sin x \cdot \dfrac{1}{-\sin x}\, du$
- $= -\int (1-2u^2+u^4)u^2 \, du$
- $= -\int (u^2 - 2u^4 + u^6) \, du$
- $= -\frac{u^3}{3} + \frac{2u^5}{5} - \frac{u^7}{7} + C$
- $= -\frac{\cos^3 x}{3} + \frac{2\cos^5 x}{5} - \frac{\cos^7 x}{7} + C$

Grading breakdown (verbatim, Indonesian):

- **Transformasi bentuk trigonometri (8)**
  - Max 8 poin jika mengubah $\sin^5 x \cos^2 x$ menjadi $(1-\cos^2 x)^2 \cos^2 x \sin x$ dengan identitas $\sin^2 x = 1-\cos^2 x$
  - 6 poin jika identitas tepat, tetapi ada kesalahan saat mengubah bentuk (misalnya pangkat $(1-\cos^2 x)$ kurang)
  - 4 poin jika sudah berusaha menggunakan identitas, tetapi tidak mendapat bentuk yang lebih sederhana
  - 2 poin jika berusaha mengubah bentuk trigonometri tapi pendekatannya kurang tepat
- **Subtitusi $u$ (8)**
  - Max 8 poin jika memilih $u = \cos x$, menentukan $du = -\sin x \, dx$, dan mengubah integral menjadi dalam bentuk $u$ dengan tepat
  - 6 poin jika pemilihan $u$ tepat, tetapi tanda negatif hilang atau ada kesalahan saat mengubah ke bentuk $u$
  - 3 poin jika substitusi tidak tepat (misalnya $u = \sin x$)
- **Penjabaran dan pengintegralan (9)**
  - Max 9 poin jika menjabarkan menjadi $u^2 - 2u^4 + u^6$ dan memperoleh $-u^3/3 + 2u^5/5 - u^7/7$ dengan tepat
  - 7 poin jika penjabaran benar, tetapi salah hitung pada satu suku hasil integral
  - 5 poin jika penjabaran salah (misalnya $(1-u^2)^2 = 1-u^4$), tetapi pengintegralan benar
  - 4 poin jika ada beberapa kesalahan pada penjabaran dan pengintegralan
- **Hasil akhir (5)**
  - Max 5 poin jika hasil akhir benar atau ekuivalen
  - 4 poin jika hasil akhir tepat, tetapi lupa $+ C$
  - 4 poin jika salah hanya karena kesalahan dari tahap sebelumnya
  - 3 poin jika ada salah tulis saat mengembalikan ke bentuk $\cos x$
  - 2 poin jika hasil akhir masih dalam bentuk $u$
- **Total:** 30

The official final answer was re-checked with SymPy: $\frac{d}{dx}\left(-\frac{\cos^3 x}{3} + \frac{2\cos^5 x}{5} - \frac{\cos^7 x}{7}\right) = \sin^5 x \cos^2 x$.

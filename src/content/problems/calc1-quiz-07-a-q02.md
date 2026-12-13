---
id: "calc1-quiz-07-a-q02"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 7 Kalkulus 1 (Kode A, 14 Nov 2025)"
paper_slug: "calc1-quiz-07-a"
question_number: 2
question_label: "2"
points: 25
language: "id"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/kuis_07_kode_a.pdf (p. 4)"
rubric_files:
  - "calc_01/quizzes/kuis_07_kode_a.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source PDF is the combined solution and rubric document, so the statement and the official rubric come from the same file."
  - "The dispatched rubric file solusi_rubrik_kuis_7_kode_a.pdf covers a different Quiz 7 paper (dated 20 Nov 2026, different problems) and was not used."
  - "Academic year and term inferred from the printed date 14 Nov 2025. The paper prints no academic year."
---

## Problem

2. [25 poin] Tentukan nilai dari

$$\int_{1}^{e^2} \frac{(\ln(x))^2}{x}\,dx$$

## Hint

Substitute $u = \ln x$, with $du = \frac{dx}{x}$, and convert the bounds: $x = 1$ maps to $u = 0$ and $x = e^2$ maps to $u = 2$. The integral becomes $\int_0^2 u^2\,du$.

## Solution

Let $u = \ln x$. Then $du = \frac1x\,dx$, which means $\frac{dx}{x} = du$. The bounds become $\ln(1) = 0$ and $\ln(e^2) = 2$, and the integral reduces to

$$\int_{1}^{e^2} \frac{(\ln x)^2}{x}\,dx = \int_{0}^{2} u^2\,du = \left[\frac{u^3}{3}\right]_{0}^{2} = \frac{8}{3} - 0 = \boxed{\frac{8}{3}}.$$

## Rubric Notes

Point weight printed in the source: 25 points, split by the rubric as 13 (substitution of $u$ and the bounds) + 12 (integral result on the interval).

Official solution (from the source PDF, math in KaTeX):
- Gunakan substitusi $u = \ln(x)$ sehingga $du = \frac1x\,dx$
- Untuk interval, batas bawah $\ln(1) = 0$ dan batas atas $\ln(e^2) = 2$, sehingga $\int_1^{e^2} \frac{(\ln x)^2}{x}\,dx = \int_0^2 \frac{u^2}{x}\cdot x\,du = \int_0^2 u^2\,du = \left[\frac{u^3}{3}\right]_0^2 = \frac13(8) - \frac13(0) = \frac83$

Rubrik (verbatim):
- Substitusi u dan substitusi interval:
  - Max 13 poin jika substitusi $u=\ln(x)$ tepat dan substitusi interval juga tepat
  - 10 poin jika substitusi $u=\ln(x)$ tepat dan substitusi interval tepat tapi lupa substitusi $dx$ jadi $du$
  - 7 poin jika substitusi $u=\ln(x)$ tepat serta juga $dx$ jadi $du$ tepat tapi tidak mensubstitusi interval
  - 4 poin jika substitusi $u=\ln(x)$ tepat tapi tidak ubah $dx$ jadi $du$ dan tidak mensubstitusi interval
- Hasil integral pada interval:
  - Max 12 poin jika hasil integral benar yakni $1/3u^3$ dan ketika dimasukkan nilai interval hasilnya juga benar
  - 9 poin jika hasil integral benar tapi salah hitung ketika memasukkan nilai interval
  - 7 poin jika hasil integral benar tapi tidak substitusi interval sehingga hasil salah
  - 6 poin jika hasil integral benar tapi tidak dimasukkan nilai interval
  - 5 poin jika hasil integral salah tapi dimasukkan nilai interval sesuai
  - 3 poin jika hasil integral salah dan ketika masukkan nilai salah juga

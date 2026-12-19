---
id: "calc2-quiz-pop-10-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 10 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-10"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-10-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 10.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Genap 2022/2023'."
  - "The formulas are embedded as images in the source PDF and were read from high-resolution page renders."
---

## Problem

Untuk soal nomor 1 mahasiswa yang memiliki NPM dengan digit ke-10 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-10 genap mengerjakan bagian b.

Hitunglah integral berikut :

**(a)** $$\int_{0}^{1} \int_{0}^{\sqrt{8}} xy\sqrt{x^{2}+1}\, dx\, dy$$

**(b)** $$\int_{0}^{1} \int_{0}^{\sqrt{15}} \frac{xy}{\sqrt{x^{2}+1}}\, dx\, dy$$

## Hint

Both integrands are a function of $x$ times $y$ with constant limits, so each integral factors into $\left(\int_0^1 y\,dy\right)\left(\int_0^{X} g(x)\,dx\right)$. Handle the $x$-integral with the substitution $u = x^{2}+1$.

## Solution

Since the limits are constant and the integrand is a product $y\,g(x)$,

$$\int_{0}^{1}\int_{0}^{X} y\,g(x)\,dx\,dy = \left(\int_{0}^{1} y\,dy\right)\left(\int_{0}^{X} g(x)\,dx\right) = \frac{1}{2}\int_{0}^{X} g(x)\,dx.$$

**Part (a).** With $u = x^{2}+1$ and $du = 2x\,dx$,

$$\int_{0}^{\sqrt{8}} x\sqrt{x^{2}+1}\,dx = \frac{1}{2}\int_{1}^{9} u^{1/2}\,du = \frac{1}{3}\left[u^{3/2}\right]_{1}^{9} = \frac{1}{3}(27-1) = \frac{26}{3}.$$

Therefore

$$\int_{0}^{1} \int_{0}^{\sqrt{8}} xy\sqrt{x^{2}+1}\, dx\, dy = \frac{1}{2}\cdot\frac{26}{3} = \frac{13}{3}.$$

**Part (b).** With the same substitution,

$$\int_{0}^{\sqrt{15}} \frac{x}{\sqrt{x^{2}+1}}\,dx = \left[\sqrt{x^{2}+1}\right]_{0}^{\sqrt{15}} = 4-1 = 3,$$

so

$$\int_{0}^{1} \int_{0}^{\sqrt{15}} \frac{xy}{\sqrt{x^{2}+1}}\, dx\, dy = \frac{1}{2}\cdot 3 = \frac{3}{2}.$$
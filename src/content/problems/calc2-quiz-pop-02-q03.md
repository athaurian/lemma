---
id: "calc2-quiz-pop-02-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 2 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-02"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-02-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 2.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Genap 2022/2023'."
  - "The formulas are embedded as images in the source PDF and were read from high-resolution page renders."
---

## Problem

Untuk soal nomor 3 - 5, hitunglah integral takwajar di bawah ini atau tunjukanlah bahwa integral tersebut divergen dengan ketentuan mahasiswa yang memiliki NPM dengan digit ke-7 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-7 genap mengerjakan bagian b.

**3. a.** $$\int_{-\infty}^{3} \frac{dx}{x^2-6x+12}$$

**b.** $$\int_{-\infty}^{2} \frac{dx}{x^2-4x+16}$$

## Hint

Complete the square in each denominator. Both integrands become $\frac{1}{u^2+c^2}$ with $c>0$, whose antiderivative is $\frac{1}{c}\arctan\left(\frac{u}{c}\right)$. Only the lower limit is improper, so evaluate the antiderivative at the finite upper limit and take $R\to -\infty$.

## Solution

**Part a.** Since $x^2-6x+12 = (x-3)^2+3$, substitute $u = x-3$:

$$\int \frac{dx}{x^2-6x+12} = \int \frac{du}{u^2+3} = \frac{1}{\sqrt{3}}\arctan\left(\frac{x-3}{\sqrt{3}}\right) + C.$$

At the upper limit $x=3$ the integrand is finite and $\arctan 0 = 0$. For the improper lower limit,

$$\lim_{R\to -\infty} \frac{1}{\sqrt{3}}\arctan\left(\frac{R-3}{\sqrt{3}}\right) = \frac{1}{\sqrt{3}}\left(-\frac{\pi}{2}\right).$$

Hence

$$\int_{-\infty}^{3} \frac{dx}{x^2-6x+12} = \frac{1}{\sqrt{3}}\left(0 - \left(-\frac{\pi}{2}\right)\right) = \frac{\pi}{2\sqrt{3}} = \boxed{\frac{\pi\sqrt{3}}{6}}.$$

**Part b.** Here $x^2-4x+16 = (x-2)^2+12$, so

$$\int \frac{dx}{x^2-4x+16} = \frac{1}{\sqrt{12}}\arctan\left(\frac{x-2}{\sqrt{12}}\right) + C = \frac{1}{2\sqrt{3}}\arctan\left(\frac{x-2}{2\sqrt{3}}\right) + C.$$

Then

$$\int_{-\infty}^{2} \frac{dx}{x^2-4x+16} = \frac{1}{2\sqrt{3}}\left(0 - \left(-\frac{\pi}{2}\right)\right) = \frac{\pi}{4\sqrt{3}} = \boxed{\frac{\pi\sqrt{3}}{12}}.$$

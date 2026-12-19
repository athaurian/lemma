---
id: "calc2-quiz-pop-04-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 4 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-04"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-04-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 4.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The formulas are embedded as images in the source PDF and were read from the extracted image objects at native resolution."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Kalkulus 2, Genap 2022/2023'."

---

## Problem

Untuk soal nomor 4 dan 5, mahasiswa yang memiliki NPM dengan digit ke-9 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-9 genap mengerjakan bagian b.

**4. Tentukanlah fungsi $f(x)$ yang direpresentasikan oleh deret di bawah ini pada himpunan konvergensinya.**

**a.** $$1 - 2x + \frac{4x^2}{2!} - \frac{8x^3}{3!} + \frac{16x^4}{4!} - \frac{32x^5}{5!} + \cdots$$

**b.** $$1 - 2x + 4x^2 - 8x^3 + 16x^4 - 32x^5 + \cdots$$

(HINT: Gunakan Important MacLaurin Series pada pdf materi kuliah)

## Hint

Part a is the Maclaurin series of $e^u$ evaluated at $u = -2x$. Part b is a geometric series with ratio $-2x$.

## Solution

**Part a.** The series is

$$\sum_{n=0}^{\infty} \frac{(-2x)^n}{n!},$$

the Maclaurin series of $e^u$ evaluated at $u = -2x$. Hence $f(x) = e^{-2x}$. The ratio of successive term magnitudes is $\dfrac{2|x|}{n+1} \to 0$ for every $x$, so the series converges on all of $\mathbb{R}$.

**Part b.** The series is

$$\sum_{n=0}^{\infty} (-2x)^n,$$

a geometric series with ratio $-2x$. It converges exactly when $|2x| < 1$, that is $|x| < \dfrac{1}{2}$, and there it sums to $f(x) = \dfrac{1}{1+2x}$. The convergence set is $\left(-\dfrac{1}{2}, \dfrac{1}{2}\right)$.

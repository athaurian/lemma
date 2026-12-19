---
id: "calc2-quiz-pop-04-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 4 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-04"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-04-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 4.pdf (p. 1)"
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

Untuk soal nomor 1 - 3 mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

**1. Tentukanlah himpunan konvergensi (convergence set) dari deret berikut.**

**a.** $$\frac{2x+4}{3} - \frac{(2x+4)^2}{9 \cdot 3} + \frac{(2x+4)^3}{27 \cdot 5} - \frac{(2x+4)^4}{81 \cdot 7} + \frac{(2x+4)^5}{243 \cdot 9} - \cdots$$

**b.** $$-\frac{3x+6}{2 \cdot 2} + \frac{(3x+6)^2}{4 \cdot 4} - \frac{(3x+6)^3}{8 \cdot 6} + \frac{(3x+6)^4}{16 \cdot 8} - \frac{(3x+6)^5}{32 \cdot 10} + \cdots$$

## Hint

Substitute $t = \frac{2x+4}{3}$ in part a and $t = \frac{3x+6}{2}$ in part b to get an alternating power series in $t$. The ratio test gives the radius, and the two endpoints need a separate test.

## Solution

**Part a.** With $t = \dfrac{2x+4}{3}$ the printed terms are $t - \dfrac{t^2}{3} + \dfrac{t^3}{5} - \dfrac{t^4}{7} + \dfrac{t^5}{9} - \cdots$, that is,

$$\sum_{n=1}^{\infty} (-1)^{n-1} \frac{t^n}{2n-1}.$$

The ratio of successive term magnitudes is $\dfrac{(2n-1)|t|}{2n+1} \to |t|$, so the series converges absolutely for $|t| < 1$ and diverges for $|t| > 1$. The condition $|t| < 1$ means $|2x+4| < 3$, that is $-\dfrac{7}{2} < x < -\dfrac{1}{2}$.

At $x = -\dfrac{1}{2}$ we have $t = 1$ and the series is $\sum_{n=1}^{\infty} \dfrac{(-1)^{n-1}}{2n-1} = \dfrac{\pi}{4}$, which converges by the alternating series test.

At $x = -\dfrac{7}{2}$ we have $t = -1$ and the series is $-\sum_{n=1}^{\infty} \dfrac{1}{2n-1}$, which diverges by comparison with the harmonic series.

So the convergence set for part a is $\left(-\dfrac{7}{2}, -\dfrac{1}{2}\right]$.

**Part b.** With $t = \dfrac{3x+6}{2}$ the printed terms are $-\dfrac{t}{2} + \dfrac{t^2}{4} - \dfrac{t^3}{6} + \dfrac{t^4}{8} - \dfrac{t^5}{10} + \cdots$, that is,

$$\sum_{n=1}^{\infty} (-1)^n \frac{t^n}{2n} = -\frac{1}{2} \sum_{n=1}^{\infty} \frac{(-t)^n}{n}.$$

The ratio of successive term magnitudes is $\dfrac{n|t|}{n+1} \to |t|$, so the series converges absolutely for $|t| < 1$ and diverges for $|t| > 1$. The condition $|t| < 1$ means $|3x+6| < 2$, that is $-\dfrac{8}{3} < x < -\dfrac{4}{3}$.

At $x = -\dfrac{4}{3}$ we have $t = 1$ and the series is $-\dfrac{1}{2}\sum_{n=1}^{\infty} \dfrac{(-1)^n}{n}$, which converges by the alternating series test.

At $x = -\dfrac{8}{3}$ we have $t = -1$ and the series is $\dfrac{1}{2}\sum_{n=1}^{\infty} \dfrac{1}{n}$, the harmonic series, which diverges.

So the convergence set for part b is $\left(-\dfrac{8}{3}, -\dfrac{4}{3}\right]$.

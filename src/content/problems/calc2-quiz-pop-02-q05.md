---
id: "calc2-quiz-pop-02-q05"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 2 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-02"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-02-q05.py"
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

**5. a.** $$\int_{0}^{\pi} \frac{\cos x\,dx}{(2-2\sin x)^{2/3}}$$

**b.** $$\int_{-\pi/2}^{\pi/2} \frac{\sin x\,dx}{(4-4\cos x)^{1/3}}$$

## Hint

Substitute $u = 2-2\sin x$ in part a and $u = 4-4\cos x$ in part b. In part a the denominator is zero at $x=\frac{\pi}{2}$ and in part b it is zero at $x=0$, so split each integral at that interior point and check that both one-sided limits of the antiderivative exist.

## Solution

**Part a.** With $u = 2-2\sin x$ we get $du = -2\cos x\,dx$, so

$$\int \frac{\cos x\,dx}{(2-2\sin x)^{2/3}} = -\frac{1}{2}\int u^{-2/3}\,du = -\frac{3}{2}(2-2\sin x)^{1/3} + C.$$

The integrand is undefined at $x=\frac{\pi}{2}$, where $2-2\sin x = 0$, so split:

$$\int_{0}^{\pi} = \lim_{b\to \pi/2^{-}}\int_{0}^{b} + \lim_{a\to \pi/2^{+}}\int_{a}^{\pi}.$$

The one-sided limits of the antiderivative are

$$\lim_{x\to \pi/2} -\frac{3}{2}(2-2\sin x)^{1/3} = 0, \qquad -\frac{3}{2}(2-2\sin 0)^{1/3} = -\frac{3}{2}\sqrt[3]{2}, \qquad -\frac{3}{2}(2-2\sin \pi)^{1/3} = -\frac{3}{2}\sqrt[3]{2}.$$

Hence

$$\int_{0}^{\pi} \frac{\cos x\,dx}{(2-2\sin x)^{2/3}} = \left(0+\frac{3}{2}\sqrt[3]{2}\right) + \left(-\frac{3}{2}\sqrt[3]{2}-0\right) = \boxed{0}.$$

Both one-sided integrals are finite, hence the improper integral converges. The result also follows from the symmetry $x\mapsto \pi-x$, which negates the integrand.

**Part b.** With $u = 4-4\cos x$ we get $du = 4\sin x\,dx$, so

$$\int \frac{\sin x\,dx}{(4-4\cos x)^{1/3}} = \frac{1}{4}\int u^{-1/3}\,du = \frac{3}{8}(4-4\cos x)^{2/3} + C.$$

Because the denominator is zero at $x=0$,

$$\int_{-\pi/2}^{\pi/2} = \lim_{b\to 0^{-}}\int_{-\pi/2}^{b} + \lim_{a\to 0^{+}}\int_{a}^{\pi/2}.$$

Here

$$\frac{3}{8}(4-4\cos(\pm\pi/2))^{2/3} = \frac{3}{8}\cdot 4^{2/3}, \qquad \frac{3}{8}(4-4\cos 0)^{2/3} = 0,$$

so

$$\int_{-\pi/2}^{\pi/2} \frac{\sin x\,dx}{(4-4\cos x)^{1/3}} = \left(0 - \frac{3}{8}\cdot 4^{2/3}\right) + \left(\frac{3}{8}\cdot 4^{2/3} - 0\right) = \boxed{0}.$$

Again both one-sided limits exist, hence the improper integral converges, and the integrand is odd on the symmetric interval $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$.

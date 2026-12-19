---
id: "calc2-quiz-02-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 2 Kalkulus 2 - Kode Soal B (Calculus 2)"
paper_slug: "calc2-quiz-02-b"
question_number: 1
question_label: "1B"
points: 35
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 2 Paket B.pdf (p. 1-2)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 2 Paket B.pdf (p. 1-2)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: no question paper exists. The Problem section is recovered from the question stem printed in the solution sheet."
  - "Paket A and Paket B are two quiz codes. Each packet is filed as its own paper."
  - "Academic year and term inferred from the printed date (27 Februari 2026) as 2025/2026 Even."
  - "The official solution prints the second one-sided limit as t to 1 from below with value -infinity, but it is t to 1 from above with value +infinity. The divergence conclusion is unaffected."
---

## Problem

Evaluasi apakah integran tak hingga berikut konvergen atau divergen.

$$\int_0^3 \frac{x^2+1}{x^2-1}\,dx$$

## Hint

The integrand is undefined at $x=1$ inside $[0,3]$, so split the integral there and evaluate each one-sided limit. A partial-fraction decomposition gives the antiderivative.

## Solution

Since $x^2-1=(x-1)(x+1)$, the integrand is undefined at $x=1$, and $1\in(0,3)$. The integral is improper and must be split at $x=1$:

$$\int_0^3 \frac{x^2+1}{x^2-1}\,dx = \lim_{t\to1^-}\int_0^t \frac{x^2+1}{x^2-1}\,dx + \lim_{t\to1^+}\int_t^3 \frac{x^2+1}{x^2-1}\,dx.$$

A partial-fraction decomposition gives

$$\frac{x^2+1}{x^2-1} = 1 + \frac{2}{x^2-1} = 1 + \frac{1}{x-1} - \frac{1}{x+1},$$

The antiderivative is

$$F(x) = x + \ln|x-1| - \ln|x+1|.$$

For the left piece, as $t\to1^-$ we have $|t-1|\to0^+$, which means $\ln|t-1|\to-\infty$ while the other terms stay bounded, and $F(t)-F(0)\to-\infty$.

For the right piece, as $t\to1^+$ we have $\ln|t-1|\to-\infty$, which means $-\ln|t-1|\to+\infty$ and $F(3)-F(t)\to+\infty$.

Both one-sided integrals diverge, one to $-\infty$ and one to $+\infty$. The improper integral diverges.

## Rubric Notes

Point weight printed in the source: 35 points.

Official solution, transcribed from the solution sheet (math in KaTeX):

Perhatikan bahwa $x^2-1=(x-1)(x+1)$. Fungsi integran tidak terdefinisi pada $x=1$, sedangkan $1\in(0,3)$. Dengan demikian integral tersebut merupakan integral tak wajar akibat adanya singularitas di dalam interval integrasi, sehingga harus dipecah sebagai berikut,

$$\int_0^3 \frac{x^2+1}{x^2-1}\,dx = \int_0^1 \frac{x^2+1}{x^2-1}\,dx + \int_1^3 \frac{x^2+1}{x^2-1}\,dx = \lim_{t\to1^-}\int_0^t \frac{x^2+1}{x^2-1}\,dx + \lim_{t\to1^+}\int_t^3 \frac{x^2+1}{x^2-1}\,dx.$$

Uraikan ke dalam bentuk pecahan parsial,

$$\frac{x^2+1}{x^2-1} = 1 + \frac{2}{x^2-1} = 1 + \frac{1}{x-1} - \frac{1}{x+1}.$$

Hitung antiturunannya,

$$\int \frac{x^2+1}{x^2-1}\,dx = x + \ln|x-1| - \ln|x+1| + c.$$

Selanjutnya untuk kemudahan penulisan misalkan $F(x) = x + \ln|x-1| - \ln|x+1|$. Karena ketika $t\to1$ berlaku $|t-1|\to0^+$ sehingga $\ln|t-1|\to-\infty$, sedangkan suku suku lainnya tetap terbatas, maka $\lim_{t\to1^-}(F(t)-F(0)) = -\infty$, sehingga

$$\int_0^3 \frac{x^2+1}{x^2-1}\,dx = \lim_{t\to1^-}(F(t)-F(0)) + \lim_{t\to1^-}(F(3)-F(t)) = -\infty.$$

Maka divergen.

[Verification Note: SymPy confirms $F'(x) = \frac{x^2+1}{x^2-1}$. The second one-sided limit is $\lim_{t\to1^+}(F(3)-F(t)) = +\infty$, because $-\ln|t-1|\to+\infty$, not the printed $t\to1^-$ with value $-\infty$. Both pieces diverge, so the printed conclusion "divergen" is correct.]

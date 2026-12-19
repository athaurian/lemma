---
id: "calc2-quiz-02-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 2 Kalkulus 2 - Kode Soal A (Calculus 2)"
paper_slug: "calc2-quiz-02-a"
question_number: 1
question_label: "1A"
points: 35
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 2 Paket A.pdf (p. 1-2)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 2 Paket A.pdf (p. 1-2)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: no question paper exists. The Problem section is recovered from the question stem printed in the solution sheet."
  - "Paket A and Paket B are two quiz codes. Each packet is filed as its own paper."
  - "Academic year and term inferred from the printed date (27 Februari 2026) as 2025/2026 Even."
  - "The official solution prints -infinity for the sum of the two one-sided limits, but the right-hand piece tends to +infinity. The divergence conclusion is unaffected."
---

## Problem

Evaluasi apakah integran tak hingga berikut konvergen atau divergen.

$$\int_0^4 \frac{x^2+4}{x^2-4}\,dx$$

## Hint

The integrand is undefined at $x=2$ inside $[0,4]$, so split the integral there and evaluate each one-sided limit. A partial-fraction decomposition gives the antiderivative.

## Solution

Since $x^2-4=(x-2)(x+2)$, the integrand is undefined at $x=2$, and $2\in(0,4)$. The integral is improper and must be split at $x=2$:

$$\int_0^4 \frac{x^2+4}{x^2-4}\,dx = \lim_{t\to2^-}\int_0^t \frac{x^2+4}{x^2-4}\,dx + \lim_{t\to2^+}\int_t^4 \frac{x^2+4}{x^2-4}\,dx.$$

A partial-fraction decomposition gives

$$\frac{x^2+4}{x^2-4} = 1 + \frac{8}{x^2-4} = 1 + \frac{2}{x-2} - \frac{2}{x+2},$$

The antiderivative is

$$F(x) = x + 2\ln|x-2| - 2\ln|x+2|.$$

For the left piece, as $t\to2^-$ we have $|t-2|\to0^+$, which means $\ln|t-2|\to-\infty$ while the other terms stay bounded, and $F(t)-F(0)\to-\infty$.

For the right piece, as $t\to2^+$ we have $\ln|t-2|\to-\infty$, which means $-2\ln|t-2|\to+\infty$ and $F(4)-F(t)\to+\infty$.

Both one-sided integrals diverge, one to $-\infty$ and one to $+\infty$. The improper integral diverges.

## Rubric Notes

Point weight printed in the source: 35 points.

Official solution, transcribed from the solution sheet (math in KaTeX):

Perhatikan bahwa $x^2-4=(x-2)(x+2)$. Fungsi integran tidak terdefinisi pada $x=2$, sedangkan $2\in(0,4)$. Dengan demikian integral tersebut merupakan integral tak wajar akibat adanya singularitas di dalam interval integrasi, sehingga harus dipecah sebagai berikut,

$$\int_0^4 \frac{x^2+4}{x^2-4}\,dx = \int_0^2 \frac{x^2+4}{x^2-4}\,dx + \int_2^4 \frac{x^2+4}{x^2-4}\,dx = \lim_{t\to2^-}\int_0^t \frac{x^2+4}{x^2-4}\,dx + \lim_{t\to2^+}\int_t^4 \frac{x^2+4}{x^2-4}\,dx.$$

Uraikan ke dalam bentuk pecahan parsial,

$$\frac{x^2+4}{x^2-4} = 1 + \frac{8}{x^2-4} = 1 + \frac{2}{x-2} - \frac{2}{x+2}.$$

Hitung antiturunannya,

$$\int \frac{x^2+4}{x^2-4}\,dx = x + 2\ln|x-2| - 2\ln|x+2| + c.$$

Selanjutnya untuk kemudahan penulisan misalkan $F(x) = x + 2\ln|x-2| - 2\ln|x+2|$. Karena ketika $t\to2^-$ berlaku $|t-2|\to0^+$ sehingga $\ln|t-2|\to-\infty$, sedangkan suku suku lainnya tetap terbatas, maka $\lim_{t\to2^-}(F(t)-F(0)) = -\infty$, sehingga

$$\int_0^4 \frac{x^2+4}{x^2-4}\,dx = \lim_{t\to2^-}(F(t)-F(0)) + \lim_{t\to2^+}(F(4)-F(t)) = -\infty.$$

Maka divergen.

[Verification Note: SymPy confirms $F'(x) = \frac{x^2+4}{x^2-4}$. The second limit is $+\infty$, not $-\infty$, since $-2\ln|t-2|\to+\infty$ as $t\to2^+$. Both one-sided pieces diverge. The printed conclusion "divergen" is correct.]

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q205"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 59
question_label: "Sample Test 59"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q205.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 516)"
rubric_files: []
has_diagram: false
---

## Problem

Find the Maclaurin polynomial of order 4 for $f(x) = \sin^2 x = \frac{1}{2}(1 - \cos 2x)$, and find a bound for the error $R_4(x)$ if $|x| \le 0.2$. Note: A better bound is obtained if you observe that $R_4(x) = R_5(x)$ and then bound $R_5(x)$.

## Hint

Expand $\cos 2x$ to get $P_4(x) = x^2 - \frac{x^4}{3}$, then bound the remainder with $\left|f^{(5)}\right| \le 16$ or, since the $x^5$ term vanishes, with $\left|f^{(6)}\right| \le 32$.

## Solution

Expand $\cos 2x$:
$$f(x) = \frac{1}{2}\left(1 - \left(1 - \frac{(2x)^2}{2!} + \frac{(2x)^4}{4!} - \cdots\right)\right) = \frac{(2x)^2}{2\cdot 2!} - \frac{(2x)^4}{2\cdot 4!} + \cdots = x^2 - \frac{x^4}{3} + \cdots$$
so the Maclaurin polynomial of order 4 is
$$P_4(x) = x^2 - \frac{x^4}{3}.$$

For the error, $f^{(n)}(x) = -2^{n-1}\cos\left(2x + \frac{n\pi}{2}\right)$ for $n \ge 1$, so $\left|f^{(5)}(x)\right| \le 2^4 = 16$ and $\left|f^{(6)}(x)\right| \le 2^5 = 32$. Taylor's formula gives
$$|R_4(x)| \le \frac{16\,|x|^5}{5!} \le \frac{16(0.2)^5}{120} \approx 4.27 \times 10^{-5}.$$
Because the series has only even powers, the coefficient of $x^5$ is zero and $R_4(x) = R_5(x)$. Using the order-5 remainder,
$$|R_5(x)| \le \frac{32\,|x|^6}{6!} \le \frac{32(0.2)^6}{720} \approx 2.84 \times 10^{-6}.$$
This second bound is much better.

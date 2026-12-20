---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q318"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 42
question_label: "9.3 Exercise 42"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

42. Specialize $f$ of Problem 41 to $f(x) = \ln x$.

(a) Show that

$$A_n = \int_1^n \ln x\,dx - \left[\frac{\ln 1 + \ln 2}{2} + \cdots + \frac{\ln(n-1)+\ln n}{2}\right] = n\ln n - n + 1 - \ln n! + \ln\sqrt{n} = 1 + \ln\frac{(n/e)^n\sqrt{n}}{n!}$$

(b) Conclude from part (a) and Problem 41 that

$$k = \lim_{n\to\infty}\frac{n!}{(n/e)^n\sqrt{n}}$$

exists. It can be shown that $k = \sqrt{2\pi}$.

(c) This means that $n! \approx \sqrt{2\pi n}(n/e)^n$, which is called **Stirling's Formula**. Use it to approximate $15!$ and compare it with the value that your calculator gives for $15!$.

## Hint

Use $\int \ln x\,dx = x\ln x - x$, $\ln 1 + \ln 2 + \cdots + \ln n = \ln n!$, and $\frac{1}{2}\ln n = \ln\sqrt{n}$.

## Solution

(a) Integrate by parts: $\int_1^n \ln x\,dx = \left[x\ln x - x\right]_1^n = n\ln n - n + 1$.

The trapezoid sum is

$$\frac{\ln 1 + \ln 2}{2} + \frac{\ln 2 + \ln 3}{2} + \cdots + \frac{\ln(n-1)+\ln n}{2} = \ln 2 + \ln 3 + \cdots + \ln(n-1) + \frac{\ln n}{2} = \ln n! - \frac{\ln n}{2} = \ln n! - \ln\sqrt{n}.$$

Subtracting gives

$$A_n = n\ln n - n + 1 - \ln n! + \ln\sqrt{n}.$$

Since $n\ln n - n = \ln\left((n/e)^n\right)$ and $1 = \ln e$,

$$A_n = 1 + \ln\frac{(n/e)^n\sqrt{n}}{n!}.$$

(b) By Problem 41, $\lim A_n = A$ exists. Then $\dfrac{(n/e)^n\sqrt{n}}{n!} = e^{A_n - 1} \to e^{A-1}$, so $k = \lim \dfrac{n!}{(n/e)^n\sqrt{n}} = e^{1-A}$ exists (and equals $\sqrt{2\pi}$).

(c) Stirling's Formula gives

$$15! \approx \sqrt{30\pi}\left(\frac{15}{e}\right)^{15} \approx 1.30043\times 10^{12},$$

compared with the exact value $15! = 1{,}307{,}674{,}368{,}000 \approx 1.30767\times 10^{12}$. The relative error is about $0.55\%$, a typical accuracy for such a small $n$.

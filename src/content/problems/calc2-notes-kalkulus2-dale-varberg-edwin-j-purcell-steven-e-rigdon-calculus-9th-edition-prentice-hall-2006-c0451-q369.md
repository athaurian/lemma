---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q369"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 46
question_label: "9.4 Exercise 46"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q369.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

46. Test for convergence or divergence.

(a) $\displaystyle\sum_{n=1}^{\infty} \sin^{2}\left(\frac{1}{n}\right)$  (b) $\displaystyle\sum_{n=1}^{\infty} \tan\left(\frac{1}{n}\right)$  (c) $\displaystyle\sum_{n=1}^{\infty} \sqrt{n}\left[1-\cos\left(\frac{1}{n}\right)\right]$

## Hint

Use the small-angle approximations $\sin x \sim x$, $\tan x \sim x$ and $1-\cos x \sim \frac{x^{2}}{2}$ as $x \to 0$, applied with $x = \frac{1}{n}$.

## Solution

**(a)** Since $\sin x \sim x$ as $x \to 0$, $\sin^{2}\left(\frac{1}{n}\right) \sim \frac{1}{n^{2}}$. Precisely,

$$\lim_{n \to \infty} \frac{\sin^{2}(1/n)}{1/n^{2}} = \left(\lim_{x \to 0}\frac{\sin x}{x}\right)^{2} = 1,$$

so the series converges by the Limit Comparison Test with $\sum \frac{1}{n^{2}}$.

**(b)** Since $\tan x \sim x$, $\tan\left(\frac{1}{n}\right) \sim \frac{1}{n}$, and

$$\lim_{n \to \infty} \frac{\tan(1/n)}{1/n} = 1.$$

Since the harmonic series diverges, the series diverges by the Limit Comparison Test.

**(c)** Since $1-\cos x \sim \frac{x^{2}}{2}$,

$$\sqrt{n}\left[1-\cos\left(\frac{1}{n}\right)\right] \sim \sqrt{n}\cdot\frac{1}{2n^{2}} = \frac{1}{2n^{3/2}},$$

and

$$\lim_{n \to \infty} \frac{\sqrt{n}\,[1-\cos(1/n)]}{1/n^{3/2}} = \frac{1}{2}.$$

Since $\sum \frac{1}{n^{3/2}}$ converges, the series converges by the Limit Comparison Test.

---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q051
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 51
question_label: '51'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 356 / book p. 347)
has_diagram: false
---
## Problem

51. For a fixed $a > 1$, let $f(x) = x^a/a^x$ on $[0, \infty)$. Show:

(a) $\lim_{x\to\infty} f(x) = 0$ Hint: Study $\ln f(x)$;

(b) $f(x)$ is maximized at $x_0 = a/\ln a$;

(c) $x^a = a^x$ has two positive solutions if $a \neq e$ and only one such solution if $a = e$;

(d) $\pi^e < e^\pi$.

## Hint

Write $\ln f(x) = a\ln x - x\ln a$. For (c) ask where $f(x) = 1$, using the maximum from (b). For (d) use the maximum of $x^{1/x}$ at $x = e$.

## Solution

**(a)** $\ln f(x) = a\ln x - x\ln a = x\left(a\dfrac{\ln x}{x} - \ln a\right)$. Since $\dfrac{\ln x}{x} \to 0$ as $x \to \infty$, the bracket tends to $-\ln a < 0$. Hence $\ln f(x) \to -\infty$ and $f(x) = e^{\ln f(x)} \to 0$.

**(b)** By the quotient rule,

$$f'(x) = \frac{a x^{a-1}a^x - x^a a^x\ln a}{a^{2x}} = \frac{x^{a-1}}{a^x}\left(a - x\ln a\right).$$

For $x > 0$ this vanishes only at $x_0 = a/\ln a$. The factor $a - x\ln a$ is positive for $x < x_0$ and negative for $x > x_0$, so $f$ increases up to $x_0$ and decreases after: the maximum is at $x_0 = a/\ln a$.

**(c)** For $x > 0$, $x^a = a^x \iff x^a/a^x = 1 \iff f(x) = 1$. The maximum value is

$$f(x_0) = \frac{(a/\ln a)^a}{a^{a/\ln a}}, \qquad \ln f(x_0) = a\ln a - a\ln\ln a - a = a\,h(a),$$

where $h(a) = \ln a - \ln\ln a - 1$. Now $h(e) = 0$ and

$$h'(a) = \frac{1}{a} - \frac{1}{a\ln a} = \frac{\ln a - 1}{a\ln a},$$

which is negative for $a < e$ and positive for $a > e$. Hence $h(a) \ge h(e) = 0$, with equality only at $a = e$. So $f(x_0) \ge 1$, with equality exactly when $a = e$.

Since $f(0^+) = 0$ and $f(x) \to 0$ as $x \to \infty$, if $a \neq e$ then $f(x_0) > 1$ and the level $1$ is crossed exactly twice, once on each side of $x_0$ (one crossing is $x = a$). If $a = e$, then $f(x_0) = 1$ and $f(x) < 1$ for every $x \neq x_0$, so $x = e$ is the only solution.

**(d)** Consider $g(x) = x^{1/x}$ for $x > 0$. Then

$$g'(x) = x^{1/x}\cdot\frac{1 - \ln x}{x^2},$$

so $g$ increases on $(0, e)$ and decreases on $(e, \infty)$, with maximum $e^{1/e}$ at $x = e$. Since $\pi > e$,

$$\pi^{1/\pi} < e^{1/e}.$$

Raising both sides to the power $e\pi$ (a positive power) gives

$$\pi^e < e^\pi.$$

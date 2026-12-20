---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q137
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q137.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Use the fact that $e = \lim_{h\to 0}(1+h)^{1/h}$ to find each limit.

(a) $\lim_{x\to 0}(1-x)^{1/x}$ Hint: $(1-x)^{1/x} = [(1-x)^{1/(-x)}]^{-1}$

(b) $\lim_{x\to 0}(1+3x)^{1/x}$

(c) $\lim_{n\to\infty}\left(\frac{n+2}{n}\right)^n$

(d) $\lim_{n\to\infty}\left(\frac{n-1}{n}\right)^{2n}$

## Hint

Rewrite each expression as $\left[(1 + u)^{1/u}\right]^{c}$ with $u \to 0$ and use the given limit for $e$.

## Solution

(a) With $u = -x$,
$$\lim_{x\to 0}(1-x)^{1/x} = \lim_{u\to 0}\left[(1+u)^{1/u}\right]^{-1} = e^{-1} = \frac{1}{e}.$$

(b) With $u = 3x$,
$$\lim_{x\to 0}(1+3x)^{1/x} = \lim_{u\to 0}\left[(1+u)^{1/u}\right]^{3} = e^{3}.$$

(c) $\left(\frac{n+2}{n}\right)^n = \left(1+\frac{2}{n}\right)^n \to e^{2}$.

(d) $\left(\frac{n-1}{n}\right)^{2n} = \left[\left(1-\frac{1}{n}\right)^{n}\right]^{2} \to \left(e^{-1}\right)^{2} = e^{-2}$.

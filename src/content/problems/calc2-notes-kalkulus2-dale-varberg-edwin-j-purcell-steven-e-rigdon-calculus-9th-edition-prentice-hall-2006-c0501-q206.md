---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q206"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 60
question_label: "Sample Test 60"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q206.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 516)"
rubric_files: []
has_diagram: false
---

## Problem

If $f(x) = \ln x$, then $f^{(n)}(x) = (-1)^{n-1}(n-1)!/x^n$. Thus, the Taylor polynomial of order $n$ based at 1 for $\ln x$ is
$$\ln x = (x-1) - \frac{1}{2}(x-1)^2 + \frac{1}{3}(x-1)^3 + \cdots + \frac{(-1)^{n-1}}{n}(x-1)^n + R_n(x).$$
How large would $n$ have to be for us to know that $|R_n(x)| \le 0.00005$ if $0.8 \le x \le 1.2$?

## Hint

Use $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x-1)^{n+1}$ with $\xi$ between $1$ and $x$, and bound $\xi$ below by $0.8$.

## Solution

By Taylor's formula, for some $\xi$ between $1$ and $x$,
$$R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x-1)^{n+1} = \frac{(-1)^n n!}{\xi^{n+1}}\cdot\frac{(x-1)^{n+1}}{(n+1)!} = \frac{(-1)^n (x-1)^{n+1}}{(n+1)\xi^{n+1}}.$$
For $0.8 \le x \le 1.2$ we have $|x-1| \le 0.2$ and $\xi \ge 0.8$ (because $\xi$ lies between $x$ and $1$, and $x \ge 0.8$). Hence
$$|R_n(x)| \le \frac{(0.2)^{n+1}}{(n+1)(0.8)^{n+1}} = \frac{1}{n+1}\left(\frac{1}{4}\right)^{n+1} \le \frac{(0.2)^{n+1}}{n+1}.$$
We need $\frac{(0.2)^{n+1}}{n+1} \le 0.00005$.
For $n = 4$: $\frac{(0.2)^5}{5} = 0.000064 > 0.00005$.
For $n = 5$: $\frac{(0.2)^6}{6} \approx 0.0000107 \le 0.00005$.
So $n = 5$ is enough (and $n = 4$ is not guaranteed).

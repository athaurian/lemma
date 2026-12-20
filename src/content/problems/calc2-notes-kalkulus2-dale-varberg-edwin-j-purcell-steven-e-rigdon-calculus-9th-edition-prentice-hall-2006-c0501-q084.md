---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q084"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 44
question_label: "9.9 Exercise 44"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q084.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Determine the order $n$ of the Maclaurin polynomial for $4\tan^{-1} x$ that is required to approximate $\pi = 4\tan^{-1} 1$ to five decimal places, that is, so that $|R_n(1)| \le 0.000005$.

## Hint

$4\tan^{-1}1=4\left(1-\frac13+\frac15-\cdots\right)$ is an alternating series, so the error is at most the first omitted term.

## Solution

For $x=1$,

$$\pi=4\tan^{-1}1=4\left(1-\frac13+\frac15-\frac17+\cdots\right),$$

an alternating series with terms decreasing to $0$. For odd $n=2m+1$ the polynomial ends with the term $\frac{4}{2m+1}$ and the first omitted term is $\frac{4}{2m+3}=\frac{4}{n+2}$, so

$$|R_n(1)|\le\frac{4}{n+2}.$$

Requiring $\frac{4}{n+2}\le 5\times 10^{-6}$ gives $n+2\ge 800000$. Since $n$ must be odd, the least admissible order is

$$n=799999,$$

for which $\frac{4}{800001}\approx 5.0\times 10^{-6}$ (and for $n=799997$, $\frac{4}{799999}\approx 5.000006\times 10^{-6}$ is still too large). The arctangent series at $x=1$ converges very slowly, so about $8\times 10^5$ terms are needed.

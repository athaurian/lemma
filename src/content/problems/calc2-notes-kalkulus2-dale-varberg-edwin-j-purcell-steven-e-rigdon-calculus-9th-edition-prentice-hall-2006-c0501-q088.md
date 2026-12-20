---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q088"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 48
question_label: "9.9 Exercise 48"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q088.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Find the fourth-order Maclaurin polynomial for $\ln[(1+x)/(1-x)]$ and bound the error $R_4(x)$ for $-0.5 \le x \le 0.5$.

## Hint

$\ln\frac{1+x}{1-x}=2\left(x+\frac{x^3}{3}+\frac{x^5}{5}+\cdots\right)$, and $f^{(5)}(x)=24(1+x)^{-5}+24(1-x)^{-5}$.

## Solution

Since $\ln\frac{1+x}{1-x}=\ln(1+x)-\ln(1-x)$ and $\ln(1\mp x)$ has the series $\mp x-\frac{x^2}{2}\mp\frac{x^3}{3}-\cdots$, the even powers cancel and

$$P_4(x)=2x+\frac{2x^3}{3}.$$

For $f^{(5)}(x)=24(1+x)^{-5}+24(1-x)^{-5}$, the maximum of $|f^{(5)}|$ on $[-0.5,0.5]$ is at $x=\pm 0.5$:

$$|f^{(5)}(\xi)|\le 24\cdot 2^{5}+24\left(\frac{3}{2}\right)^{-5}=768+3.16=771.16.$$

Hence

$$|R_4(x)|\le 771.16\cdot\frac{(0.5)^5}{120}\approx 0.2009.$$

(A sharper bound from the series itself is $|R_4(x)|\le\frac{2|x|^5}{5(1-x^2)}\le\frac{1}{60}\approx 0.0167$.)

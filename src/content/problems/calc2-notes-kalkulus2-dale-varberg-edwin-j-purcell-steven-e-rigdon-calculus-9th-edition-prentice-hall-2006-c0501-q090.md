---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q090"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 50
question_label: "9.9 Exercise 50"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q090.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In analogy with Problem 49,

$$\cos x = 1-\frac{x^2}{2}+\frac{x^4}{24}+R_5(x).$$

If $0 \le x \le 1$, give a good bound for $|R_5(x)|$. Then use your result to approximate $\int_0^1\cos x\,dx$ and give a bound for the error.

## Hint

$R_5(x)=-\frac{\cos\xi}{6!}x^6$ with $0<\xi<x$, so $|R_5(x)|\le\frac{x^6}{720}$. Integrate this inequality to bound the error of the integral.

## Solution

Since $\cos^{(6)}x=-\cos x$, Taylor's formula gives $R_5(x)=-\frac{\cos\xi}{720}x^6$ with $0<\xi<x$. For $0\le x\le 1$,

$$|R_5(x)|\le\frac{x^6}{720}\le\frac{1}{720}\approx 0.00139.$$

Integrating,

$$\int_0^1\cos x\,dx=\int_0^1\left(1-\frac{x^2}{2}+\frac{x^4}{24}\right)dx+\int_0^1 R_5(x)\,dx\approx 1-\frac16+\frac{1}{120}=\frac{101}{120}=0.8416667.$$

The error is at most

$$\int_0^1|R_5(x)|\,dx\le\int_0^1\frac{x^6}{720}\,dx=\frac{1}{5040}\approx 0.000198.$$

(The exact value is $\sin 1=0.84147098$, within the bound.)
